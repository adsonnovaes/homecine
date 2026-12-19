export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, "id") ?? "";

  // IDs do IMDb têm o formato tt0000000
  if (!/^tt\d{7,10}$/.test(id)) {
    throw createError({ statusCode: 400, statusMessage: "ID inválido" });
  }

  return omdbRequest({ i: id });
});
