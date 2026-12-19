# Homecine

## Tecnologias utilizadas

- Nuxt3
- Tailwind
- Vuetify3
- Pinia
- TypeScript

## Funcionalidades

- Login simulado através do  [Dummyjson](https://dummyjson.com/docs/auth#auth-login).
- Gerenciamento de estado da aplicação feita pelo pinia.
- Consumo da api do [OMDB](https://www.omdbapi.com/).
- Listagem de filmes, com a possibilidade de pesquisa pelo título e tipo de mídia (Série ou filmes e séries).
- Visualização de todos os detalhes do item da lista, ao clicar no card.

## Setup

Make sure to install the dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm run dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm run build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm run preview

# yarn
yarn preview

# bun
bun run preview
```

## Deploy - Controle de variáveis de ambiente e configuração do projeto:

``` ts
runtimeConfig: {
	// privado: só existe no servidor
	omdbApiKey: process.env.OMDB_API_KEY || "",
	omdbApi: process.env.OMDB_API || "https://www.omdbapi.com/",
	public: {
		authApi: process.env.AUTH_API || "",
	},
},
```

As variáveis de ambiente estão definidas no `nuxt.config.ts`. Ao subir a aplicação na Vercel (ou em outra plataforma), defina-as no painel do projeto. Os nomes estão no arquivo `.env.example`:

```.env
OMDB_API_KEY=

OMDB_API=https://www.omdbapi.com/

AUTH_API=https://dummyjson.com/auth/login
```

Apenas a `OMDB_API_KEY` precisa ser gerada, no site `https://www.omdbapi.com/`. As outras duas são a própria API da OMDb e uma API fake que simula a autenticação.

> **Segurança:** a chave da OMDb é privada e fica só no servidor. O front-end chama as rotas `/api/omdb/search` e `/api/omdb/:id` (em `server/api/omdb`), que adicionam a chave à requisição. Por isso o projeto precisa de deploy com servidor (`nuxt build`, que é o padrão da Vercel), não de `nuxt generate`. Em runtime, as variáveis também podem ser sobrescritas com `NUXT_OMDB_API_KEY`, `NUXT_OMDB_API` e `NUXT_PUBLIC_AUTH_API`.

Para mandar para produção, utilizei a vercel, onde após logado e vinculado com a conta do github, é possível criar um novo projeto. Com a conta vinculada ao github os projetos aparecem e pode selecioná-lo. Ao fazer isso, a tela de configuração aparece em seguida e o que precisa adicionar. Nesse ponto que será adicionado as varáveis de ambiente.
Após adicionar as variáveis de ambiente é só realizar o deploy, aguardar o build e por fim as urls geradas.

[Acessar o projeto](https://homecine-omega.vercel.app/) e veja o resultado final.
