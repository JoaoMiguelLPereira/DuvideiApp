/**
 * O Auth.js volta para `pages.signIn` com `?error=<CODE>`. Aqui os códigos viram
 * uma frase que diz o que aconteceu e o que fazer — sem isso a pessoa que
 * cancela no Google volta para a tela de login sem nenhuma explicação.
 */
const MESSAGES: Record<string, string> = {
  AccessDenied:
    "O acesso com o Google foi cancelado ou não autorizado. Tente de novo ou entre com e-mail e senha.",
  OAuthAccountNotLinked:
    "Esse e-mail já está ligado a outra forma de entrar. Use e-mail e senha.",
  OAuthSignin: "Não foi possível abrir o Google. Tente novamente.",
  OAuthCallback: "O Google não devolveu os dados do login. Tente novamente.",
  OAuthCreateAccount:
    "Não foi possível criar sua conta com o Google agora. Tente novamente.",
  Configuration:
    "O login com Google não está configurado corretamente no site. Avise quem cuida do RespondeAki.",
  Verification: "Esse link de acesso expirou. Peça um novo.",
  SessionRequired: "Sua sessão expirou. Entre novamente.",
  CredentialsSignin: "E-mail ou senha incorretos.",
  Callback: "Não foi possível concluir o login. Tente novamente.",
};

const FALLBACK = "Não foi possível entrar agora. Tente novamente.";

export function oauthErrorMessage(
  code: string | null | undefined,
): string | null {
  if (!code) return null;
  return MESSAGES[code] ?? FALLBACK;
}
