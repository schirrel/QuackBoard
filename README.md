# ~~QuickBoard~~ QuackBoard

Aplicação de gerenciamento de projetos.

## Decisões

### Sessão
Optei por utilizar um identificador simples como sessao para possibilitar varias pessoas utilizarem em navegadores diferentes sem cruzamento de informacoes.

### Dados e persistencia
Para salvar as imagens, utilizei o blob storage do firebase, pois é facil e simples de utilizar, alem de gratuito. Para casos de produção o melhro é utilizar um aws storage com signed url, mas para simplificar utilizei esse por hora.
Não adicionei cache nem otimização nas imagems para ganhar tempo em demais validações, mas aqui o correto seria ter um gerador de thumbmais
O banco de dados utilizei o mongo, por ser de facil inicialização, não necessidade de creates e por ser muito rapido. Poderia ter utilizado o firebase tambem, o que eu costumo fazer, mas para algo mais robusto sinto que o mogno faz mais sentido.
Optei por criar ele localmente com docker, mas para o deploy de preview vou utilizar o Atlas oficial da Mongo.

### Datas
Decidi usar string com apenas dia mes e ano para facilitar, ja que data sempre da um trabalho quando manipulada, mas em projetos de produção com validação mais complexa, usaria tempo com timestamp

### Tecnologia principal
Decidido por utilizar Nuxt pois o framework é fullstack e já traz toda uma configuração para api, alem de ter uma grande gama de módulos faceis de utilizar.
Ele traz tudo de bom que o Vue tem e mais. Sem perder nada.
Utilizei a sua UI oficial Nuxt UI, baseada em tailwind que possui muitos componentes e uma otima comunidade, alguams coisas eu optei por usar CSS, o que eu sou mais fã, mas com o tempo habil que tinha, e alguns percursos pessoais, decidi utilziar a biblioteca para nao prejudicar o desempenho.
Criei alguns loaders animados, espero que gostem.

### Quanto a busca
Eu tive duas interpretações e implementei as duas:
** uma busca inicial apenas fazendo o hightlight do que tem em lista
** uma busca texto onde busca direto no banco todos com aquele tesxto.

---

## Rodando o projeto localmente

### env
O projeto necessida de uma url mongodb e de um firebase storage para salvar as imagems.
```
NUXT_MONGOOSE_URI=
NUXT_API_KEY=
NUXT_AUTH_DOMAIN=
NUXT_DATABASE_URL=
NUXT_PROJECT_ID=
NUXT_STORAGE_BUCKET=
NUXT_MESSAGING_SENDER_ID=
NUXT_APP_ID=
NUXT_MEASUREMENT_ID=
```

### Dentro do container
```sh
cd infra
docker compose up -d
```

### Apenas o banco no container
```sh
 cd infra
 docker compose up database -d
 cd ../webapp
 npm install && npm run dev
```

---

# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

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
pnpm dev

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
pnpm build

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
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

Check out the [deployment documentation](https://nuxt.com/docs/getting-started/deployment) for more information.
