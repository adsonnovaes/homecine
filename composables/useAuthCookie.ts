// Cookie da sessão com flags seguras: expira, só trafega por HTTPS em produção
// e não é enviado em requisições cross-site.
export const useAuthCookie = () =>
  useCookie<string | null>("token", {
    maxAge: 60 * 60 * 24, // 1 dia
    sameSite: "strict",
    secure: !import.meta.dev,
    path: "/",
  });
