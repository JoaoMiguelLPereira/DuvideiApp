"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";

import { AVATAR_SIZE } from "@respondeaki/core";

import { Button } from "@/components/ui/button";

const MIN_ZOOM = 1;
const MAX_ZOOM = 4;

type CropState = {
  zoom: number;
  /** Deslocamento do centro da imagem relativo ao quadrado de recorte (1 = largura toda). */
  offsetX: number;
  offsetY: number;
};

type NaturalSize = { width: number; height: number };

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function displayRatio(size: NaturalSize, zoom: number) {
  const minSide = Math.min(size.width, size.height);
  return {
    width: (size.width / minSide) * zoom,
    height: (size.height / minSide) * zoom,
  };
}

function clampCrop(state: CropState, size: NaturalSize | null): CropState {
  const zoom = clamp(state.zoom, MIN_ZOOM, MAX_ZOOM);
  if (!size || size.width <= 0 || size.height <= 0) {
    return { zoom, offsetX: 0, offsetY: 0 };
  }
  const disp = displayRatio(size, zoom);
  const maxX = Math.max(0, (disp.width - 1) / 2);
  const maxY = Math.max(0, (disp.height - 1) / 2);
  return {
    zoom,
    offsetX: clamp(state.offsetX, -maxX, maxX),
    offsetY: clamp(state.offsetY, -maxY, maxY),
  };
}

/** Recorta a imagem exatamente na área escolhida pelo usuário e exporta em JPEG. */
export async function renderCroppedAvatar(
  file: File,
  crop: CropState,
): Promise<Blob> {
  const bitmap = await createImageBitmap(file).catch(() => null);
  if (!bitmap) {
    throw new Error("Não consegui ler essa imagem. Use JPG, PNG ou WebP.");
  }

  try {
    const size = { width: bitmap.width, height: bitmap.height };
    const safe = clampCrop(crop, size);
    const disp = displayRatio(size, safe.zoom);

    const fx = (disp.width / 2 - 0.5 - safe.offsetX) / disp.width;
    const fy = (disp.height / 2 - 0.5 - safe.offsetY) / disp.height;
    const sx = fx * bitmap.width;
    const sy = fy * bitmap.height;
    const sw = bitmap.width / disp.width;
    const sh = bitmap.height / disp.height;

    const canvas = document.createElement("canvas");
    canvas.width = AVATAR_SIZE;
    canvas.height = AVATAR_SIZE;

    const context = canvas.getContext("2d");
    if (!context) {
      throw new Error("Seu navegador não conseguiu abrir a imagem.");
    }

    // JPEG não tem transparência: sem isto o fundo de um PNG ficaria preto
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, AVATAR_SIZE, AVATAR_SIZE);
    context.imageSmoothingQuality = "high";
    context.drawImage(
      bitmap,
      sx,
      sy,
      sw,
      sh,
      0,
      0,
      AVATAR_SIZE,
      AVATAR_SIZE,
    );

    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, "image/jpeg", 0.85),
    );
    if (!blob) throw new Error("Seu navegador não conseguiu abrir a imagem.");
    return blob;
  } finally {
    bitmap.close();
  }
}

export function AvatarCropDialog({
  file,
  saving,
  onCancel,
  onConfirm,
}: {
  file: File;
  saving: boolean;
  onCancel: () => void;
  onConfirm: (blob: Blob) => void;
}) {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [natural, setNatural] = useState<NaturalSize | null>(null);
  const [crop, setCrop] = useState<CropState>({
    zoom: 1,
    offsetX: 0,
    offsetY: 0,
  });
  const [dragging, setDragging] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistRef = useRef<number | null>(null);

  useEffect(() => {
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    setNatural(null);
    setCrop({ zoom: 1, offsetX: 0, offsetY: 0 });
    setLoadError(null);
    return () => {
      URL.revokeObjectURL(url);
    };
  }, [file]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && !saving) onCancel();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onCancel, saving]);

  const setZoomAnchored = useCallback(
    (nextZoom: number) => {
      setCrop((prev) => {
        const clampedZoom = clamp(nextZoom, MIN_ZOOM, MAX_ZOOM);
        const ratio = clampedZoom / prev.zoom;
        return clampCrop(
          {
            zoom: clampedZoom,
            offsetX: prev.offsetX * ratio,
            offsetY: prev.offsetY * ratio,
          },
          natural,
        );
      });
    },
    [natural],
  );

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (saving || !natural) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    pointersRef.current.set(event.pointerId, {
      x: event.clientX,
      y: event.clientY,
    });
    if (pointersRef.current.size === 2) {
      const [a, b] = Array.from(pointersRef.current.values());
      pinchDistRef.current = Math.hypot(b!.x - a!.x, b!.y - a!.y);
    }
    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!pointersRef.current.has(event.pointerId) || !natural) return;
    const prevPoint = pointersRef.current.get(event.pointerId)!;
    const nextPoint = { x: event.clientX, y: event.clientY };
    const stageSize = stageRef.current?.clientWidth || 280;

    if (pointersRef.current.size === 1) {
      const dx = (nextPoint.x - prevPoint.x) / stageSize;
      const dy = (nextPoint.y - prevPoint.y) / stageSize;
      pointersRef.current.set(event.pointerId, nextPoint);
      setCrop((prev) =>
        clampCrop(
          {
            zoom: prev.zoom,
            offsetX: prev.offsetX + dx,
            offsetY: prev.offsetY + dy,
          },
          natural,
        ),
      );
      return;
    }

    if (pointersRef.current.size === 2) {
      const prevPointers = Array.from(pointersRef.current.values());
      const prevMidX = (prevPointers[0]!.x + prevPointers[1]!.x) / 2;
      const prevMidY = (prevPointers[0]!.y + prevPointers[1]!.y) / 2;

      pointersRef.current.set(event.pointerId, nextPoint);
      const nextPointers = Array.from(pointersRef.current.values());
      const nextMidX = (nextPointers[0]!.x + nextPointers[1]!.x) / 2;
      const nextMidY = (nextPointers[0]!.y + nextPointers[1]!.y) / 2;
      const nextDist = Math.hypot(
        nextPointers[1]!.x - nextPointers[0]!.x,
        nextPointers[1]!.y - nextPointers[0]!.y,
      );

      const prevDist = pinchDistRef.current;
      pinchDistRef.current = nextDist;
      const scaleFactor =
        prevDist && prevDist > 0 ? nextDist / prevDist : 1;
      const dx = (nextMidX - prevMidX) / stageSize;
      const dy = (nextMidY - prevMidY) / stageSize;

      setCrop((prev) => {
        const nextZoom = clamp(prev.zoom * scaleFactor, MIN_ZOOM, MAX_ZOOM);
        const ratio = nextZoom / prev.zoom;
        return clampCrop(
          {
            zoom: nextZoom,
            offsetX: prev.offsetX * ratio + dx,
            offsetY: prev.offsetY * ratio + dy,
          },
          natural,
        );
      });
    }
  }

  function handlePointerEnd(event: ReactPointerEvent<HTMLDivElement>) {
    pointersRef.current.delete(event.pointerId);
    if (pointersRef.current.size < 2) {
      pinchDistRef.current = null;
    }
    if (pointersRef.current.size === 0) {
      setDragging(false);
    }
  }

  function handleWheel(event: ReactWheelEvent<HTMLDivElement>) {
    if (saving || !natural) return;
    event.preventDefault();
    const delta = -event.deltaY * 0.002;
    setZoomAnchored(crop.zoom + delta);
  }

  async function handleSave() {
    if (saving || !natural) return;
    try {
      const blob = await renderCroppedAvatar(file, crop);
      onConfirm(blob);
    } catch (err) {
      setLoadError(
        err instanceof Error
          ? err.message
          : "Não consegui recortar essa imagem.",
      );
    }
  }

  const disp = natural ? displayRatio(natural, crop.zoom) : null;
  const isModified =
    crop.zoom > MIN_ZOOM + 0.001 ||
    Math.abs(crop.offsetX) > 0.001 ||
    Math.abs(crop.offsetY) > 0.001;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={() => {
        if (!saving) onCancel();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="avatar-crop-title"
        className="w-full max-w-md rounded-3xl bg-surface p-5 text-ink-900 shadow-2xl ring-1 ring-ink-200 sm:p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="avatar-crop-title"
              className="text-lg font-semibold tracking-tight"
            >
              Ajustar foto de perfil
            </h2>
            <p className="mt-0.5 text-xs text-ink-500">
              Arraste para enquadrar e use o zoom para aproximar.
            </p>
          </div>
          {isModified ? (
            <button
              type="button"
              disabled={saving}
              onClick={() => setCrop({ zoom: 1, offsetX: 0, offsetY: 0 })}
              className="shrink-0 cursor-pointer rounded-full px-2.5 py-1 text-xs font-medium text-ink-600 transition-colors hover:bg-ink-100 hover:text-ink-900 disabled:opacity-50"
            >
              Centralizar
            </button>
          ) : null}
        </div>

        <div className="mt-4 flex justify-center">
          <div
            ref={stageRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerEnd}
            onPointerCancel={handlePointerEnd}
            onWheel={handleWheel}
            className={`relative aspect-square w-full max-w-[18rem] touch-none select-none overflow-hidden rounded-2xl bg-ink-900/90 ring-1 ring-ink-200 ${
              dragging ? "cursor-grabbing" : "cursor-grab"
            }`}
          >
            {previewUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={previewUrl}
                alt="Prévia da foto de perfil"
                draggable={false}
                onLoad={(event) => {
                  const img = event.currentTarget;
                  if (img.naturalWidth > 0 && img.naturalHeight > 0) {
                    setNatural({
                      width: img.naturalWidth,
                      height: img.naturalHeight,
                    });
                  }
                }}
                onError={() =>
                  setLoadError(
                    "Não consegui ler essa imagem. Use JPG, PNG ou WebP.",
                  )
                }
                style={
                  disp
                    ? {
                        left: `${(0.5 + crop.offsetX - disp.width / 2) * 100}%`,
                        top: `${(0.5 + crop.offsetY - disp.height / 2) * 100}%`,
                        width: `${disp.width * 100}%`,
                        height: `${disp.height * 100}%`,
                      }
                    : undefined
                }
                className={`pointer-events-none absolute max-w-none ${
                  disp ? "opacity-100" : "opacity-0"
                }`}
              />
            ) : null}

            {/* Grade sutil de enquadramento (regra dos terços) */}
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 transition-opacity duration-150 ${
                dragging ? "opacity-70" : "opacity-25"
              }`}
            >
              <div className="absolute inset-y-0 left-1/3 w-px bg-white/60" />
              <div className="absolute inset-y-0 left-2/3 w-px bg-white/60" />
              <div className="absolute inset-x-0 top-1/3 h-px bg-white/60" />
              <div className="absolute inset-x-0 top-2/3 h-px bg-white/60" />
            </div>

            {/* Guia circular para ajudar a enquadrar onde o avatar aparece redondo */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 rounded-full ring-2 ring-inset ring-white/75"
              style={{ boxShadow: "0 0 0 9999px rgba(0, 0, 0, 0.35)" }}
            />
          </div>
        </div>

        {loadError ? (
          <p role="alert" className="mt-3 text-center text-sm text-red-600">
            {loadError}
          </p>
        ) : (
          <div className="mt-4 flex items-center gap-3">
            <button
              type="button"
              aria-label="Diminuir zoom"
              disabled={saving || crop.zoom <= MIN_ZOOM}
              onClick={() => setZoomAnchored(crop.zoom - 0.25)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-ink-200 bg-surface text-base font-semibold text-ink-700 transition-colors hover:bg-ink-100 disabled:pointer-events-none disabled:opacity-40"
            >
              −
            </button>
            <input
              type="range"
              aria-label="Zoom da foto"
              min={MIN_ZOOM}
              max={MAX_ZOOM}
              step={0.01}
              disabled={saving || !natural}
              value={crop.zoom}
              onChange={(event) => setZoomAnchored(Number(event.target.value))}
              className="h-2 flex-1 cursor-pointer accent-brand-600"
            />
            <button
              type="button"
              aria-label="Aumentar zoom"
              disabled={saving || crop.zoom >= MAX_ZOOM}
              onClick={() => setZoomAnchored(crop.zoom + 0.25)}
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-ink-200 bg-surface text-base font-semibold text-ink-700 transition-colors hover:bg-ink-100 disabled:pointer-events-none disabled:opacity-40"
            >
              +
            </button>
            <span className="w-10 shrink-0 text-right font-mono text-xs font-medium tabular-nums text-ink-500">
              {crop.zoom.toFixed(1)}x
            </span>
          </div>
        )}

        <div className="mt-5 flex gap-2">
          <Button
            variant="secondary"
            className="flex-1"
            disabled={saving}
            onClick={onCancel}
          >
            Cancelar
          </Button>
          <Button
            className="flex-1"
            disabled={saving || !natural || Boolean(loadError)}
            onClick={() => void handleSave()}
          >
            {saving ? "Salvando..." : "Salvar foto"}
          </Button>
        </div>
      </div>
    </div>
  );
}
