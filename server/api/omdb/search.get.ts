const ALLOWED_TYPES = new Set(["", "movie", "series"]);

export default defineEventHandler(async (event) => {
  const { s, type = "", page = "1" } = getQuery(event);

  const search = typeof s === "string" ? s.trim() : "";
  const pageNumber = Number(page);

  if (search.length < 3 || search.length > 100) {
    throw createError({ statusCode: 400, statusMessage: "Parâmetro de busca inválido" });
  }
  if (typeof type !== "string" || !ALLOWED_TYPES.has(type)) {
    throw createError({ statusCode: 400, statusMessage: "Tipo inválido" });
  }
  if (!Number.isInteger(pageNumber) || pageNumber < 1 || pageNumber > 100) {
    throw createError({ statusCode: 400, statusMessage: "Página inválida" });
  }

  return omdbRequest({ s: search, type, page: pageNumber });
});
