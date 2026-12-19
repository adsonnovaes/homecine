import type { OmdbApiResponse } from "~/types/Omdb";

// As requisições passam pelas rotas do servidor Nuxt (server/api/omdb),
// que adicionam a chave da OMDb sem expô-la no bundle do cliente.
export const useOmdbFetch = async (
  search: string,
  type: "movie" | "series" | "",
  page: number
): Promise<OmdbApiResponse> => {
  try {
    const data = await $fetch<OmdbApiResponse | null>("/api/omdb/search", {
      query: { s: search, type, page },
    });

    if (data && data.Response === "False") {
      throw new Error(`Erro na busca: ${data.Error}`);
    }

    return (
      data ?? {
        Response: "False",
        Search: [],
        totalResults: "0",
      }
    );
  } catch (error) {
    console.error("Failed to fetch data:", error);
    throw error;
  }
};

export const useOmdbFetchDetail = async (imdbId: string): Promise<any> => {
  try {
    const data = await $fetch<OmdbApiResponse | null>(
      `/api/omdb/${encodeURIComponent(imdbId)}`
    );

    if (data && data.Response === "False") {
      throw new Error(`Erro na busca: ${data.Error}`);
    }

    return data;
  } catch (error) {
    console.error("Failed to fetch detail data:", error);
    throw error;
  }
};
