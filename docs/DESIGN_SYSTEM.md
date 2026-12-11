# Design System para ONGs de Animais

**Versão:** 1.3  
**Status:** normativo  
**Modelo:** layout-first, multi-ONG  
**Referência visual aprovada:** `docs/prototype.html`  
**Stack de referência:** React + TypeScript

## 1. Finalidade

Este documento é a fonte única de verdade para design e implementação dos sites públicos das ONGs. Um único layout atende todas as ONGs; cada ONG personaliza apenas sua identidade.

Os verbos **DEVE**, **NÃO DEVE** e **PODE** indicam, respectivamente, obrigação, proibição e opção permitida.

### Regra central

Nenhuma ONG pode alterar espaçamento, tipografia, ordem dos blocos ou comportamento de um componente. Se uma necessidade não couber no sistema, ela deve virar proposta de evolução do design system, nunca uma exceção local.

## 2. Princípios

1. **Layout antes da cor.** Hierarquia, espaçamento e ordem de leitura resolvem a página. A cor nunca é o único recurso para comunicar algo.
2. **O animal é o conteúdo.** A foto e a história do animal têm o maior peso visual. Decoração não compete com o animal.
3. **Adotar e doar sempre visíveis.** As duas ações principais aparecem em todas as páginas, sem exigir rolagem no mobile quando o template assim definir.
4. **Restrição protege a ONG.** Limitar a personalização evita sites quebrados, ilegíveis ou fora do ar por erro de configuração.
5. **Acessível por padrão.** Contraste, foco visível, alvo de toque e texto alternativo fazem parte do componente.
6. **Uma verdade, um lugar.** Todo valor visual existe como token; nada fica solto dentro do componente.

## 3. Objetivos e escopo da v1

### Objetivos

- Criar o site de uma nova ONG em até um dia útil usando tema, logo, fotos e textos, sem CSS novo.
- Montar 100% das páginas públicas somente com os templates deste documento.
- Publicar zero combinação de cores abaixo do contraste mínimo.
- Permitir adoção ou doação em até três cliques a partir de qualquer página.

### Dentro do escopo

- Site público institucional da ONG.
- Catálogo de animais para adoção.
- Página do animal e formulário de intenção de adoção.
- Doação única e mensal, como vitrine e chamada para provedor externo.
- Campanhas, eventos, histórias e FAQ.
- Painel simples de tema com cores, logo e foto de capa.

### Fora do escopo

- Área logada do adotante e acompanhamento pós-adoção.
- Checkout próprio de pagamento.
- E-commerce ou loja.
- Aplicativo nativo.
- Editor livre de páginas.
- Dark mode.

## 4. Arquitetura em três camadas

| Camada | Conteúdo | Quem altera |
| --- | --- | --- |
| Fundamentos (`tokens/base`) | Neutros, cores de estado, espaçamento, tipografia, raios, sombras, breakpoints e durações | Equipe da plataforma |
| Tema da ONG (`tokens/theme`) | Cor primária, cor secundária, cor de destaque, logo, foto de capa, nome e cidade | ONG, com validação |
| Semântica (`tokens/semantic`) | Mapeamento de uso, como `action-primary`, `surface`, `text-primary` e `focus-ring` | Equipe da plataforma |

Componentes **DEVEM** consumir somente a camada semântica. Temas **DEVEM** escrever somente na camada de tema.

### 4.1 Matriz de personalização

| Elemento | ONG pode alterar? | Regra |
| --- | --- | --- |
| Cor primária, secundária e de destaque | Sim | Uma cor cada, em hexadecimal, com validação de contraste |
| Logo | Sim | SVG ou PNG transparente, respeitando a área segura |
| Foto de capa do hero | Sim | Foto real, no mínimo 1600 × 900 px |
| Fonte tipográfica | Não | Família única da plataforma na v1 |
| Ordem dos blocos | Não | Definida pelo template |
| Textos, fotos e dados dos animais | Sim | Dentro dos limites de cada componente |
| Cores de sucesso, alerta e erro | Não | Fixas da plataforma |
| Arredondamento e sombras | Não | Fixos da plataforma |

Blocos opcionais podem ser ligados ou desligados. Eles **NÃO DEVEM** ser reordenados, duplicados ou substituídos por HTML próprio.

## 5. Grid, espaçamento e breakpoints

### 5.1 Grid e container

| Token | Valor | Uso |
| --- | --- | --- |
| `container-max` | 1200 px | Largura máxima do conteúdo |
| `container-pad` | 16 px no mobile; 32 px no desktop | Respiro lateral |
| Colunas | 4 no mobile; 8 no tablet; 12 no desktop | Grade fluida |
| Gutter | 16 px no mobile; 24 px no desktop | Espaço entre colunas |
| `section-gap` | 48 px no mobile; 80 px no desktop | Distância vertical entre seções |

Fundos de seção podem se expandir além do container; o conteúdo permanece limitado a 1200 px.

### 5.2 Escala de espaçamento

A escala é baseada em 4 px. Todo espaçamento interno e externo **DEVE** usar um destes valores:

| Tokens | Valores | Uso típico |
| --- | --- | --- |
| `space-1` a `space-3` | 4, 8 e 12 px | Ícone-texto e agrupamentos internos |
| `space-4` e `space-5` | 16 e 20 px | Padding de cards e distância entre campos |
| `space-6` e `space-8` | 24 e 32 px | Seções compactas e blocos |
| `space-10` e `space-12` | 40 e 48 px | Separação de grupos |
| `space-16` e `space-20` | 64 e 80 px | Seções principais no desktop |

Valores fora da escala são erro de implementação.

### 5.3 Breakpoints

| Nome | Largura | Comportamento de referência |
| --- | --- | --- |
| `sm` | 0–639 px | Uma coluna; menu e filtros em drawer; CTA fixo inferior opcional |
| `md` | 640–1023 px | Duas colunas de cards; filtros recolhíveis acima da lista |
| `lg` | 1024–1279 px | Três colunas de cards; filtros em coluna lateral fixa |
| `xl` | 1280 px ou mais | Container de 1200 px; três ou quatro colunas conforme o template |

Nada essencial pode depender de hover ou rolagem horizontal. Se não funciona com toque, teclado e 360 px, não está pronto.

## 6. Tipografia, forma e elevação

### 6.1 Tipografia

- Títulos usam Nunito, acolhedora e pouco formal.
- Texto e interface usam Public Sans.
- Não usar serifada editorial nem fonte excessivamente arredondada, como Baloo 2.
- Altura de linha padrão: 1,5 no corpo e 1,15–1,25 nos títulos.
- Parágrafos devem ter no máximo 68 caracteres por linha.
- Texto corrido nunca deve ser justificado nem escrito em caixa alta.
- Caixa alta é reservada a rótulos curtos com espaçamento entre letras.

| Estilo | Tamanho / altura de linha | Peso | Uso e limite |
| --- | --- | --- | --- |
| `display` | 40/48 px; 32/38 px no mobile | 700 | Somente título do hero da home; máximo de 60 caracteres |
| `h1` | 32/40 px | 700 | Um por página |
| `h2` | 26/34 px | 700 | Título de seção |
| `h3` | 20/28 px | 600 | Título de card e bloco |
| `body-lg` | 18/28 px | 400 | Introdução de página e seção |
| `body` | 16/24 px | 400 | Texto padrão e mínimo absoluto |
| `body-sm` | 14/20 px | 400 | Metadados, legendas e ajuda de formulário |
| `label` | 14/20 px | 600 | Rótulos, botões e navegação |
| `caption` | 12/16 px | 400 | Créditos e notas; nunca informação essencial |

### 6.2 Forma e elevação

| Token | Valor | Aplicação |
| --- | --- | --- |
| `radius-sm` | 9 px | Campos e elementos compactos |
| `radius-md` | 14 px | Cards e imagens |
| `radius-lg` | 18 px | Painéis, modais e blocos de destaque |
| `radius-full` | 999 px | Botões, selos, avatares e chips |
| `shadow-1` | Suave, apenas vertical | Card em repouso e header ao rolar |
| `shadow-2` | Média | Card em hover/foco, dropdowns e drawer |
| `shadow-3` | Forte | Modal e painel fixo de adoção/doação |
| Borda padrão | 1 px na cor `border` | Separação quando não houver sombra |

Os valores técnicos de sombra estão em `src/design-system/tokens.json`.

### 6.3 Direção visual aprovada

O layout base aprovado é o protótipo v1.3 em `docs/prototype.html`. Ele deve parecer um site real de abrigo: acolhedor, direto, pouco formal e factual.

Características obrigatórias:

- Fundo branco e bordas finas.
- Barra de serviço com horários e telefone.
- Hero com foto legendada e dados práticos de visita.
- Fichas de animais com número, dados estruturados e anotações honestas da equipe.
- Processo de adoção em lista numerada.
- Números de impacto com período e fonte.
- Textos conversados, específicos e sem promessas vagas.

Anti-padrões proibidos:

- Gradientes decorativos.
- Foto em blob ou forma orgânica animada.
- Letreiro infinito.
- Cards flutuantes.
- Patinhas decorativas.
- Sombras coloridas.
- Fundo creme genérico.
- Bordas pretas grossas.
- Serifada editorial ou fonte excessivamente arredondada.

## 7. Cores e personalização por ONG

A ONG escolhe três cores. Estados, fundos, bordas e textos sobre cor são calculados pelo sistema e não podem ser editados manualmente.

### 7.1 Entradas do tema

| Entrada | Token gerado | Onde aparece |
| --- | --- | --- |
| Cor primária | `brand-primary` | Botão principal, links, foco e elementos ativos |
| Cor secundária | `brand-secondary` | Fundos suaves de seção, selos e detalhes do hero |
| Cor de destaque | `brand-accent` | Botão de doação, chamadas urgentes e números de impacto |

### 7.2 Derivação automática

De cada cor de entrada, o sistema gera:

- `-hover`: 8% mais escura.
- `-active`: 14% mais escura.
- `-soft`: fundo com 10% da cor sobre branco.
- `-border`: borda derivada de forma controlada.
- `-on`: branco ou neutro 900, conforme o maior contraste.

Componentes nunca recebem a cor bruta da ONG. Eles recebem o token semântico já derivado e validado.

### 7.3 Cores fixas

| Uso | Valor |
| --- | --- |
| Sucesso | `#2E7D32` |
| Alerta | `#B7791F` |
| Erro | `#B3261E` |
| Texto principal | `#1F2A2E` |
| Texto secundário | `#5A6B66` |
| Fundo | `#FFFFFF` |
| Fundo suave | `#F4F8F6` |
| Borda | `#DCE6E2` |

Neutros e cores de estado nunca são substituídos pela cor da ONG.

### 7.4 Validação de contraste

A validação é bloqueante:

- Texto normal sobre fundo: contraste mínimo de 4,5:1.
- Texto grande, com 18 px ou mais, ou 14 px em negrito ou mais: mínimo de 3:1.
- Se branco sobre a cor primária não atingir 4,5:1, o sistema escurece a primária em passos de 5% até atingir o mínimo.
- A cor ajustada deve ser mostrada para aprovação da ONG.
- Se qualquer par obrigatório continuar inválido, a publicação deve ser bloqueada com a identificação do par que falhou.
- Não existe publicação manual por cima do bloqueio.
- Status de animal deve combinar cor, ícone e texto.

### 7.5 Temas de exemplo

Os exemplos usam a mesma estrutura; muda a identidade, não o layout:

| Tema | Primária | Destaque |
| --- | --- | --- |
| Verde | `#0E7C6B` | `#E67E22` |
| Roxo | `#5B4CAD` | `#D97706` |
| Azul | `#1565C0` | `#C21807` |

A cor secundária continua sendo uma entrada obrigatória de cada ONG.

### 7.6 Fluxo de criação de tema

1. A ONG informa as três cores, envia o logo e a foto de capa.
2. O sistema deriva os tokens, valida o contraste e monta prévia da home, listagem e página do animal.
3. A ONG aprova a prévia ou troca a cor problemática.
4. Após aprovação, o tema é publicado como conjunto de variáveis.
5. Uma troca futura repete o fluxo e não exige deploy de código.

É proibido criar variante de componente porque a cor de uma ONG ficou ruim nele. O problema deve ser resolvido na derivação da cor ou no token semântico, nunca com CSS específico por ONG.

### 7.7 Preferências do sistema operacional

Quando o visitante pedir contraste aumentado ou movimento reduzido, o site deve respeitar a preferência: bordas e focos reforçados, animações removidas e transições instantâneas. Nenhum tema pode desativar esse comportamento.

## 8. Componentes de base

Todo componente deve ter repouso, hover, foco visível, ativo e desabilitado. Erro e carregamento são obrigatórios quando aplicáveis. O foco visível usa anel de 2 px em `focus-ring`, com afastamento de 2 px, em todos os temas.

| Componente | Especificação |
| --- | --- |
| `Button` | Variantes primária, doação, secundária com contorno e fantasma. Tamanhos M de 40 px e G de 48 px. Rótulo em `label`, máximo de 24 caracteres. Um único botão primário por área visível. |
| `Input`, `Select`, `Textarea` | Rótulo sempre visível acima do campo. Ajuda abaixo. Erro abaixo, com texto e ícone, ligado por `aria-describedby`. Altura mínima de 44 px. Placeholder nunca substitui rótulo. |
| `Checkbox`, `Radio`, `Switch` | Área de toque de 44 × 44 px. Grupo com `fieldset` e legenda. Estado marcado não depende só de cor. |
| `Header` | Fixo ao rolar, com `shadow-1`. Logo à esquerda, navegação central e botões Adotar e Doar à direita. No mobile: logo, Doar e menu. |
| `Footer` | Quatro colunas no desktop e empilhado no mobile: sobre a ONG, navegação, contato/endereço e transparência. |
| `Tabs`, `Accordion`, FAQ | Accordion é o padrão para FAQ e detalhes longos. Tabs somente com duas a cinco seções curtas e equivalentes. |
| `Modal`, `Drawer`, `Toast` | Modal somente para confirmação e formulário curto; fecha com Esc e devolve o foco. Toast dura 5 segundos e nunca contém a única cópia de uma informação. |
| `Badge`, `Chip`, `Tag` | Status do animal e filtros ativos. Texto é obrigatório além da cor. |
| `Pagination`, `Breadcrumb` | Paginação numerada na listagem; breadcrumb a partir da página do animal. |
| `Skeleton`, `EmptyState`, `ErrorState` | Toda lista e formulário deve ter carregamento, vazio com próxima ação e erro com opção de tentar novamente. |

## 9. Componentes de domínio

| Componente | Especificação |
| --- | --- |
| `AnimalCard` | Foto 4:3, nome em `h3`, espécie/sexo/idade/porte em uma linha, selo de status, cidade e botão Conhecer. Card inteiro clicável, com foco único. Sem foto real, usar placeholder neutro com ícone; nunca foto de outro animal. |
| `AnimalFilters` | Espécie, sexo, idade, porte, cidade e compatibilidade com crianças/outros animais. Desktop em coluna lateral. Mobile em drawer, com Aplicar e Limpar fixos no rodapé. |
| `AnimalGallery` | Foto principal e até oito miniaturas. Setas, teclado, contador como “2 de 6” e texto alternativo por foto. Sem autoplay. |
| `AdoptionPanel` | Painel sticky com foto pequena, nome, status e botões Quero adotar e Doar. No mobile, barra fixa inferior sem cobrir o conteúdo; reservar espaço no fim da página. |
| `AdoptionForm` | Etapas curtas com progresso, dados pessoais, casa e rotina, e confirmação. Salvar rascunho local. Mostrar resumo de erros no topo com links para os campos. |
| `DonationCard`, `DonationWidget` | Valores sugeridos e valor livre; doação única ou mensal. Mensal pode ser destacada sem esconder a única. Explicar o destino em uma frase. Botão na cor de destaque. |
| `ImpactStats` | Números sempre com período e fonte, como “312 adoções em 2025”. Número sem contexto é proibido. |
| `StoryCard`, `Testimonial` | História de adoção, foto antes/depois opcional e nome do adotante somente com consentimento registrado. |
| `EventCard`, `CampaignBanner` | Data, local e tipo do evento. Campanha com meta e progresso em barra e texto, nunca só barra. |
| `Hero` | Foto real, título `display`, subtítulo de uma frase e CTAs Adotar e Doar. Altura máxima de 70vh. Texto sobre foto somente com camada de contraste validada. |

### Limites de conteúdo

- Nome do animal: até 30 caracteres.
- Resumo do card: até 90 caracteres.
- Título de campanha: até 60 caracteres.
- Título do hero: até 60 caracteres.
- Rótulo de botão: até 24 caracteres.

O CMS deve contar e avisar. O layout nunca deve quebrar por texto longo: ele trunca com critério ou impede a publicação.

## 10. Templates de página

Cada template define blocos em ordem fixa. Blocos opcionais podem ser desligados; nenhum bloco pode mudar de posição.

| Template | Blocos em ordem |
| --- | --- |
| T1 — Home | Hero → busca rápida por espécie → animais em destaque (6) → como adotar em 3 passos → números de impacto → campanha ativa opcional → histórias opcionais → chamada de doação → FAQ resumido opcional |
| T2 — Listagem de animais | Título e total → filtros → grade de `AnimalCard` com 12 por página → paginação → bloco opcional para alerta de novas chegadas |
| T3 — Página do animal | Breadcrumb → galeria e `AdoptionPanel` → sobre o animal → requisitos de adoção → localização aproximada → animais semelhantes (3–4) |
| T4 — Doar | Título e frase de destino → `DonationWidget` → para onde vai o dinheiro em 3 itens → outras formas de ajudar → transparência |
| T5 — Sobre a ONG | História → missão em uma frase → números de impacto → equipe/abrigos opcional → transparência e documentos |
| T6 — Campanhas, eventos e contato | Título → texto em `body` → imagem 16:9 opcional → CTA único ao final. Contato usa formulário padrão, endereço e horário. |

### Páginas de sistema

- **404:** mensagem clara, busca e atalhos para Adotar e Doar.
- **Busca sem resultado:** explicar o filtro aplicado, oferecer limpar filtros e mostrar animais disponíveis recentes.
- **Confirmação:** informar o que aconteceu, próximo passo, prazo de contato da ONG e canal de dúvidas. Nunca mostrar apenas “obrigado”.

## 11. Responsividade

| Elemento | Mobile (`sm`) | Desktop (`lg` ou maior) |
| --- | --- | --- |
| Navegação | Drawer com foco preso e Esc para fechar | Barra horizontal no header |
| Filtros | Drawer com Aplicar e Limpar fixos | Coluna lateral fixa |
| Grade de animais | Uma coluna; duas em paisagem curta, opcionalmente | Três colunas |
| `AdoptionPanel` | Barra fixa inferior | Coluna sticky ao lado da galeria |
| Tabelas | Lista de rótulo e valor | Tabela completa |
| Formulário de adoção | Um campo por linha; teclado numérico quando aplicável | Até duas colunas em campos curtos pareados |

## 12. Acessibilidade

O padrão mínimo é WCAG 2.2 AA:

- Alvo de toque mínimo de 44 × 44 px.
- Espaçamento mínimo de 8 px entre alvos adjacentes.
- Ordem de foco idêntica à ordem visual.
- Nenhum conteúdo acessível somente por hover ou gesto.
- Foto de animal com texto alternativo descritivo.
- Imagem decorativa com `alt=""`.
- Erros de formulário anunciados, ligados ao campo e resumidos no topo.
- Transições entre 150 e 250 ms, desativadas com `prefers-reduced-motion`.
- Zoom de 200% sem perda de conteúdo nem rolagem horizontal até 320 px de largura efetiva.
- Página com `lang="pt-BR"`.
- Títulos de página únicos e descritivos.
- Contraste conforme a seção 7.4.

## 13. Imagens, ícones e conteúdo

### 13.1 Fotografia dos animais

- Usar foto real e atual.
- A foto principal deve mostrar rosto ou corpo inteiro, com boa luz.
- Fotos tremidas, escuras ou com pessoas em destaque não entram no card.
- Proporções fixas: card 4:3, galeria 4:3, hero 16:9 e história 16:9.
- Recorte central com ponto focal ajustável; a proporção nunca muda por ONG.
- Usar WebP ou AVIF com fallback, versões responsivas e carregamento preguiçoso fora da primeira dobra.
- Peso máximo: 200 KB na foto do card e 350 KB no hero.
- Vídeo é opcional na galeria, com controles e legenda, sem autoplay com som.

### 13.2 Logo, ícones e ilustração

- Logo em área de exibição de 160 × 40 px no header, proporção livre dentro da caixa e alinhamento à esquerda.
- O sistema escolhe a versão do logo conforme a superfície; a ONG não escolhe por página.
- Ícones de uma única biblioteca, traço de 2 px e grade de 24 px.
- Ícone deve acompanhar texto, exceto ações universais com rótulo acessível, como fechar, menu e buscar.
- Ilustração somente em estados vazios, 404 e confirmações.
- Ilustração nunca substitui foto real de animal.

### 13.3 Tom e microcopia

Usar textos específicos e orientados à ação:

- “Quero adotar a Mel”.
- “Doe R$ 30 por mês”.
- Fatos verificáveis: idade, porte, vacinas e castração.
- Próximo passo sempre explícito.

Evitar:

- “Clique aqui”.
- “Saiba mais” sem destino claro.
- Texto que culpa o visitante ou dramatiza o resgate.
- Promessas que a ONG não controla, como “adoção garantida”.

## 14. Implementação técnica

A stack de referência é React + TypeScript. Outra stack pode ser usada se consumir os mesmos tokens e respeitar os contratos de componente.

### 14.1 Tokens como código

Tokens vivem em JSON versionado e devem gerar variáveis CSS e constantes TypeScript quando aplicável.

Exemplo de saída:

```css
:root {
  --color-action-primary: var(--theme-primary-adjusted);
  --color-action-primary-hover: var(--theme-primary-hover);
  --color-donate: var(--theme-accent-adjusted);
  --color-text-primary: #1f2a2e;
  --color-surface: #ffffff;
  --color-focus-ring: var(--theme-primary-adjusted);
  --space-4: 16px;
  --radius-md: 14px;
}
```

Regras:

- Componente com valor visual literal fora dos tokens deve falhar no lint de design.
- O tema da ONG é um objeto validado no servidor com três cores, logo e capa.
- A validação de contraste roda no salvamento e na publicação.
- Troca de tema não exige rebuild; variáveis são injetadas por site via SSR ou folha de tema por ONG.
- Arquivos gerados a partir dos tokens não devem ser editados manualmente.

### 14.2 Contratos de componente

- Cada componente deve ter documentação viva, como Storybook, com variantes, estados, limites de texto e exemplo acessível.
- Testes mínimos: renderização dos estados, navegação por teclado nos interativos e contraste dos pares de cor usados.
- Dados do animal chegam por props ou API tipada: nome, espécie, sexo, idade, porte, status, cidade, fotos e características.
- Componente de apresentação não busca dados por conta própria.

### 14.3 Performance

| Métrica | Limite |
| --- | --- |
| LCP mobile em 4G simulado | Até 2,5 s em T1, T2 e T3 |
| CLS | Até 0,1, com proporção de imagem reservada |
| JavaScript inicial | Até 200 KB comprimido na home |
| Fontes | No máximo três pesos, com `font-display: swap` |

## 15. Governança

- Correção visual sem quebra: versão patch.
- Componente ou bloco novo: versão minor.
- Mudança que quebra layout ou token: versão major, com migração documentada.
- Mudança no sistema exige problema real, proposta com impacto em todos os temas, aprovação de design e desenvolvimento e atualização deste documento na mesma entrega.
- Componente depreciado permanece por uma versão minor antes da remoção.
- ONGs não recebem CSS customizado nem fontes próprias.
- Pedidos fora do sistema entram na fila de evolução.

## 16. Checklists de aceite

### 16.1 Página nova

- [ ] Usa um template da seção 10, sem blocos fora de ordem.
- [ ] Nenhum valor visual está fora dos tokens.
- [ ] CTAs de adotar e doar estão alcançáveis conforme o template.
- [ ] Funciona em 360 px e 1280 px, sem rolagem horizontal.
- [ ] Foco visível em todos os interativos, na ordem visual.
- [ ] Estados de carregamento, vazio e erro estão implementados.
- [ ] Imagens têm proporção, peso e texto alternativo corretos.
- [ ] Contraste atende WCAG 2.2 AA.
- [ ] Alvos de toque têm pelo menos 44 × 44 px.

### 16.2 Tema novo de ONG

- [ ] Validação de contraste aprovada em todos os pares obrigatórios.
- [ ] Prévia aprovada na home, listagem e página do animal.
- [ ] Logo legível no header em fundo claro e, se houver, escuro.
- [ ] Foto de capa real, com pelo menos 1600 × 900 px e ponto focal definido.
- [ ] Nenhuma cor de estado foi alterada pelo tema.
- [ ] Nenhum CSS específico da ONG foi criado.

Uma entrega só está pronta quando passa nos checklists aplicáveis. Layout aprovado apenas “no olho”, sem checklist, não conta como pronto.

## 17. Ordem sugerida de construção

1. Tokens base, semânticos, derivação de tema e validação de contraste.
2. Componentes de base: botão, campos, header, footer e estados.
3. Componentes de domínio: `AnimalCard`, filtros, `AdoptionPanel` e doação.
4. Templates T2 e T3, depois T1, T4, T5 e T6.
5. Painel de tema da ONG e fluxo de prévia/aprovação.
6. Documentação viva e checklist de aceite automatizado no CI.
