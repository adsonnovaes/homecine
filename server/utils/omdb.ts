// Faz a chamada à OMDb no servidor, para que a chave da API nunca chegue ao navegador.
export async function omdbRequest(query: Record<string, string | number>) {
  const { omdbApiKey, omdbApi } = useRuntimeConfig();

  if (!omdbApiKey) {
    throw createError({ statusCode: 500, statusMessage: "OMDb API key não configurada" });
  }

  return await $fetch<Record<string, unknown>>(omdbApi, {
    query: { ...query, apikey: omdbApiKey },
    timeout: 10_000,
  }).catch(() => {
    throw createError({ statusCode: 502, statusMessage: "Falha ao consultar a OMDb" });
  });
}
