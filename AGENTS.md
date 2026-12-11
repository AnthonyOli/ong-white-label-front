# AGENTS.md — ong-white-label-front

Front (Vite + React + TS) do repositório irmão `../ong-white-label`
(back NestJS + Prisma). O OpenAPI do back (`GET /api/docs-json`,
fonte em `src/swagger.ts`) é a verdade do contrato: em divergência,
o front se adapta, nunca o contrário. 

## Tenant por subdomínio (regra crítica)

- O back resolve o tenant SÓ pelo primeiro rótulo do host
  (`<slug>.dominio`); `localhost` puro, IP, `www` e header/query/env
  retornam `404 Tenant não encontrado`.
- Isentas de tenant: `GET /api`, `POST /api/tenant` e `GET /api/docs*`.
- Tudo sob o prefixo global `/api` (o client já acrescenta; nunca
  duplicar o prefixo nos paths).
- `VITE_API_URL` aponta sempre para um subdomínio, ex.
  `http://minha-ong.localhost:3000`; nunca trocar por `localhost:3000`
  puro nem criar fallback por header/query no front.
- Em dev, o slug vem do subdomínio da URL (`src/lib/api.ts`);
  sem slug válido, mostrar estado "ONG não encontrada", não retry cego.

## Chamadas à API

- Base e token centralizados em `src/lib/api.ts`: `fetch` nativo,
  `Content-Type: application/json`, `Authorization: Bearer <token>`.
  Sem axios nem segundo client.
- O back usa `ValidationPipe(whitelist, forbidNonWhitelisted)`:
  enviar exatamente os campos do DTO, sem extras, ou a API responde 400.
- Auth: `POST /api/auth/register` e `POST /api/auth/login` sob o subdomínio da
  ONG retornam JWT (`sub`, `email`, `role`, `tenantId`). Login com
  5 falhas/15min por tenant+e-mail retorna `429`: exibir "tente mais
  tarde", sem retry automático.
- Papéis `ADMIN`/`MEMBER` (`@Roles` no back): gestão de usuários e
  exclusões de animais/lares/campanhas/patrocinadores são ADMIN —
  o front esconde a ação e o back continua sendo a trava real.
- Rotas públicas (`/public/*`, sem token) × internas (com token do
  mesmo tenant). Dado de interessado em adoção nunca aparece em tela
  pública. Mural exibe patrocinador só com `showPublic`; Pix é só
  chave exibida + lançamento manual, sem pagamento online.
- Fotos são linhas da tabela `Photo` (`animal.photos` traz objetos com
  `url`, não strings). `POST /api/animals/:id/photos/presign` cria a
  linha e retorna `id`/`key`/`uploadUrl`/`publicUrl`; o cliente faz PUT
  com o mesmo `Content-Type`. Remoção em
  `DELETE /api/animals/:id/photos`.

## Coerência de tipos e escopo

- Espelhar enums do back sem renomear: status do animal
  (`AVAILABLE`, `ADOPTED`, `IN_FOSTER`), `role` (`ADMIN`, `MEMBER`).
- Não duplicar regra de negócio do back no front (isolamento por
  tenant, transições de status, rehash de senha): front valida só
  formato; o back decide.
- `.env.example` é o mapa das envs `VITE_*`; documentar lá toda env
  nova. Segredo nunca vai para `VITE_*` (vira bundle público).
- Menor diff: reutilizar `api()` e tipos existentes antes de criar
  helper, componente ou dependência nova.

## Design system

### Fonte de verdade

Antes de criar ou alterar qualquer interface, leia integralmente:

1. `docs/DESIGN_SYSTEM.md`
2. `src/design-system/tokens.json`
3. `src/design-system/theme.schema.json`, ao trabalhar com temas de ONGs

O PDF em `docs/design-system-ongs-animais-especificacao.pdf` é a versão
visual da especificação. Em caso de divergência, `docs/DESIGN_SYSTEM.md`
e `tokens.json` prevalecem para implementação.

### Regras obrigatórias

- O sistema é **layout-first**: estrutura, grid, espaçamento, tipografia,
  ordem dos blocos e comportamento dos componentes são fixos.
- Cada ONG pode personalizar somente cor primária, cor secundária, cor de
  destaque, logo, foto de capa, nome e cidade.
- Não crie CSS, variantes ou exceções específicas por ONG.
- Não use cores, espaçamentos, raios, sombras, tamanhos de fonte ou
  breakpoints fora dos tokens.
- Componentes devem consumir tokens semânticos, nunca a cor bruta
  informada pela ONG.
- Cores de sucesso, alerta e erro são fixas da plataforma.
- Toda combinação de texto e fundo deve atender WCAG 2.2 AA.
- Cor nunca pode ser o único indicador de status, erro ou seleção.
- Toda lista, formulário e página deve prever carregamento, vazio e erro
  quando aplicável.
- Não altere a ordem dos blocos de um template. Blocos opcionais podem ser
  ocultados, mas não reordenados ou duplicados.
- Não introduza HTML livre, fonte própria, dark mode ou editor visual por
  ONG na v1.
- Preserve acessibilidade por teclado, foco visível, alvo de toque mínimo
  de 44 × 44 px e funcionamento em 360 px sem rolagem horizontal.
- Respeite `prefers-reduced-motion` e pedidos de contraste aumentado do
  sistema operacional.

### Fluxo de trabalho

1. Identifique o template e os componentes existentes antes de criar algo
   novo.
2. Reutilize componentes do catálogo sempre que possível.
3. Se uma necessidade não couber no sistema, registre-a como proposta de
   evolução do design system; não crie uma exceção local silenciosa.
4. Ao criar um componente, implemente estados de repouso, hover, foco
   visível, ativo e desabilitado, além de erro e carregamento quando
   aplicável.
5. Ao concluir, execute os checklists de aceite de
   `docs/DESIGN_SYSTEM.md`.
6. Informe quais arquivos foram alterados, quais tokens/componentes foram
   usados e qualquer regra que não pôde ser atendida.

### Restrições de implementação

- Stack de referência: Vite + TypeScript.
- Outra stack é permitida somente se consumir os mesmos tokens e respeitar
  os contratos de componente.
- Componentes de apresentação não devem buscar dados por conta própria;
  recebam dados tipados por props ou pela camada de dados da aplicação.
- Tokens devem gerar variáveis CSS e, quando aplicável, constantes
  TypeScript.
- Valores visuais literais fora dos tokens devem falhar no lint de design.
- A troca de tema não deve exigir rebuild da aplicação.

## Verificação

- `npm run build` (`tsc --noEmit` + `vite build`) verde antes de
  concluir; testar contra o back real via `http://<slug>.localhost:3000`
  com tenant do seed (`admin@<slug>.org`).
