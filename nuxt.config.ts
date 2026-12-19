import vuetify, { transformAssetUrls } from "vite-plugin-vuetify";

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2024-04-03",
  devtools: { enabled: true },

  build: {
    transpile: ["vuetify"],
  },

  css: ["~/assets/css/tailwind.css"],

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  modules: [
    (_options, nuxt) => {
      nuxt.hooks.hook("vite:extendConfig", (config) => {
        // @ts-expect-error
        config.plugins.push(vuetify({ autoImport: true }));
      });
    },
    "@pinia/nuxt",
  ],

  runtimeConfig: {
    // Privado: disponível apenas no servidor (server/api/omdb).
    // Pode ser sobrescrito em runtime com NUXT_OMDB_API_KEY / NUXT_OMDB_API.
    omdbApiKey: process.env.OMDB_API_KEY || "",
    omdbApi: process.env.OMDB_API || "https://www.omdbapi.com/",
    public: {
      authApi: process.env.AUTH_API || "",
    },
  },

  vite: {
    vue: {
      template: {
        transformAssetUrls,
      },
    },
  },
});
