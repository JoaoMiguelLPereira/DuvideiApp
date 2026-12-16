import { sign } from "node:crypto";
import * as http2 from "node:http2";

import { prisma } from "@respondeaki/db";

export type PushPayload = {
  title: string;
  body: string;
  /** Caminho interno para abrir quando a pessoa toca na notificação (ex.: "/feed/abc"). */
  href?: string;
};

function base64Url(input: Buffer | string): string {
  const buf = typeof input === "string" ? Buffer.from(input, "utf8") : input;
  return buf.toString("base64url");
}

function normalizePem(raw: string): string {
  return raw.replace(/\\n/g, "\n").trim();
}

// ---------------------------------------------------------------------------
// Android — Firebase Cloud Messaging (HTTP v1)
// ---------------------------------------------------------------------------

let cachedFcmToken: { accessToken: string; expiresAt: number } | null = null;

function fcmConfigured(): boolean {
  return Boolean(
    process.env.FCM_PROJECT_ID &&
      process.env.FCM_CLIENT_EMAIL &&
      process.env.FCM_PRIVATE_KEY,
  );
}

async function getFcmAccessToken(): Promise<string> {
  if (cachedFcmToken && cachedFcmToken.expiresAt > Date.now() + 60_000) {
    return cachedFcmToken.accessToken;
  }

  const clientEmail = process.env.FCM_CLIENT_EMAIL!;
  const privateKey = normalizePem(process.env.FCM_PRIVATE_KEY!);
  const nowSec = Math.floor(Date.now() / 1000);

  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claim = base64Url(
    JSON.stringify({
      iss: clientEmail,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: nowSec,
      exp: nowSec + 3600,
    }),
  );

  const unsigned = `${header}.${claim}`;
  const signature = sign("RSA-SHA256", Buffer.from(unsigned, "utf8"), privateKey);
  const assertion = `${unsigned}.${base64Url(signature)}`;

  const response = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error(`Falha ao obter token OAuth do FCM (${response.status})`);
  }

  const data = (await response.json()) as {
    access_token: string;
    expires_in: number;
  };
  cachedFcmToken = {
    accessToken: data.access_token,
    expiresAt: Date.now() + data.expires_in * 1000,
  };
  return data.access_token;
}

async function sendFcm(token: string, payload: PushPayload): Promise<void> {
  const projectId = process.env.FCM_PROJECT_ID;
  if (!projectId || !fcmConfigured()) return;

  const accessToken = await getFcmAccessToken();
  const response = await fetch(
    `https://fcm.googleapis.com/v1/projects/${encodeURIComponent(projectId)}/messages:send`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        message: {
          token,
          notification: {
            title: payload.title,
            body: payload.body,
          },
          data: payload.href ? { href: payload.href } : {},
          android: {
            priority: "high",
            notification: {
              sound: "default",
            },
          },
        },
      }),
      cache: "no-store",
    },
  );

  if (response.ok) return;

  const text = await response.text().catch(() => "");
  if (
    response.status === 404 ||
    text.includes("UNREGISTERED") ||
    text.includes("INVALID_ARGUMENT")
  ) {
    await removeStaleToken(token);
    return;
  }

  throw new Error(`FCM respondeu ${response.status}: ${text.slice(0, 200)}`);
}

// ---------------------------------------------------------------------------
// iOS — Apple Push Notification service (APNs HTTP/2)
// ---------------------------------------------------------------------------

let cachedApnsJwt: { token: string; expiresAt: number } | null = null;

function apnsConfigured(): boolean {
  return Boolean(
    process.env.APNS_KEY_ID &&
      process.env.APNS_TEAM_ID &&
      process.env.APNS_PRIVATE_KEY,
  );
}

function getApnsJwt(): string {
  // O APNs aceita o mesmo JWT por até 60 min; renovamos a cada 50 min.
  if (cachedApnsJwt && cachedApnsJwt.expiresAt > Date.now()) {
    return cachedApnsJwt.token;
  }

  const keyId = process.env.APNS_KEY_ID!;
  const teamId = process.env.APNS_TEAM_ID!;
  const privateKey = normalizePem(process.env.APNS_PRIVATE_KEY!);
  const nowSec = Math.floor(Date.now() / 1000);

  const header = base64Url(JSON.stringify({ alg: "ES256", kid: keyId }));
  const claim = base64Url(JSON.stringify({ iss: teamId, iat: nowSec }));
  const unsigned = `${header}.${claim}`;

  const signature = sign("sha256", Buffer.from(unsigned, "utf8"), {
    key: privateKey,
    dsaEncoding: "ieee-p1363",
  });

  const jwt = `${unsigned}.${base64Url(signature)}`;
  cachedApnsJwt = {
    token: jwt,
    expiresAt: Date.now() + 50 * 60_000,
  };
  return jwt;
}

function sendApns(deviceToken: string, payload: PushPayload): Promise<void> {
  if (!apnsConfigured()) return Promise.resolve();

  const bundleId = process.env.APNS_BUNDLE_ID || "br.com.kfokar.app";
  const isSandbox =
    (process.env.APNS_ENV ??
      (process.env.NODE_ENV === "production" ? "production" : "sandbox")) ===
    "sandbox";
  const host = isSandbox
    ? "https://api.sandbox.push.apple.com"
    : "https://api.push.apple.com";

  const jwt = getApnsJwt();
  const body = JSON.stringify({
    aps: {
      alert: {
        title: payload.title,
        body: payload.body,
      },
      sound: "default",
    },
    ...(payload.href ? { href: payload.href } : {}),
  });

  return new Promise<void>((resolve, reject) => {
    const client = http2.connect(host);
    let settled = false;

    const finish = (err?: Error) => {
      if (settled) return;
      settled = true;
      client.close();
      if (err) reject(err);
      else resolve();
    };

    client.on("error", (err) => finish(err));

    const req = client.request({
      ":method": "POST",
      ":path": `/3/device/${encodeURIComponent(deviceToken)}`,
      authorization: `bearer ${jwt}`,
      "apns-topic": bundleId,
      "apns-push-type": "alert",
      "apns-priority": "10",
      "content-type": "application/json",
      "content-length": Buffer.byteLength(body),
    });

    req.setTimeout(10_000, () => {
      req.close();
      finish(new Error("Timeout ao enviar push pelo APNs"));
    });

    let status = 0;
    let responseText = "";

    req.on("response", (headers) => {
      status = Number(headers[":status"] ?? 0);
    });
    req.setEncoding("utf8");
    req.on("data", (chunk: string) => {
      responseText += chunk;
    });
    req.on("error", (err) => finish(err));
    req.on("end", () => {
      if (status >= 200 && status < 300) {
        finish();
        return;
      }
      if (
        status === 410 ||
        responseText.includes("BadDeviceToken") ||
        responseText.includes("Unregistered")
      ) {
        void removeStaleToken(deviceToken).finally(() => finish());
        return;
      }
      finish(
        new Error(`APNs respondeu ${status}: ${responseText.slice(0, 200)}`),
      );
    });

    req.end(body);
  });
}

async function removeStaleToken(token: string): Promise<void> {
  try {
    await prisma.pushDevice.deleteMany({ where: { token } });
  } catch {
    // já removido
  }
}

/**
 * Envia uma notificação push para todos os aparelhos registrados da pessoa.
 * Nunca propaga erros para não interromper curtidas, comentários ou mensagens.
 */
export async function sendPushToUser(
  userId: string,
  payload: PushPayload,
): Promise<void> {
  if (!fcmConfigured() && !apnsConfigured()) return;

  try {
    const devices = await prisma.pushDevice.findMany({
      where: { userId },
      select: { token: true, platform: true },
    });
    if (devices.length === 0) return;

    const results = await Promise.allSettled(
      devices.map((device) =>
        device.platform === "IOS"
          ? sendApns(device.token, payload)
          : sendFcm(device.token, payload),
      ),
    );

    for (const result of results) {
      if (result.status === "rejected") {
        console.error("[push]", result.reason);
      }
    }
  } catch (error) {
    console.error("[push]", error);
  }
}
