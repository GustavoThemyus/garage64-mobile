# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Instruções permanentes pra qualquer agente de IA que trabalhe neste repositório.
Vale pra toda sessão, sem exceção, mesmo que a instrução não seja repetida no prompt.

---

## Convenções do projeto

- **Idioma do código:** inglês, 100%. Nomes de variável, função, componente, arquivo e chave de texto.
- **Idioma da interface:** português e inglês. Nenhum texto de tela direto no componente: tudo sai de `src/i18n/` (`en.ts` é a referência e `pt.ts` tem as mesmas chaves).
- **Idioma da conversa comigo e dos comentários de código:** português.
- **Commits:** Conventional Commits (`feat`, `fix`, `docs`, `refactor`, `chore`). Um commit faz uma coisa só.
- **Branches:** GitHub Flow. `main` + branches temporárias no padrão `tipo/descricao-curta`.
- **Cores:** nenhuma cor hardcoded em componente. Tudo sai do objeto de tema central.
- **Comentários:** só o porquê que não é óbvio (limitação, regra de negócio, contorno). Curtos, em português. Nada que repita o que o código já diz.

---

## Fluxo de trabalho

Depois de **qualquer mudança** no projeto, sem esperar o usuário pedir:

1. **Verificar.** Rodar `npx tsc --noEmit`, `npm run verify:engine` e `npx expo-doctor`. Se a mudança mexeu em rotas, configuração ou dependências, rodar também o export das três plataformas (`npx expo export -p ios`, `-p android`, `-p web`). Se algo falhar, não commitar: corrigir, ou avisar o que ficou pendente.
2. **Atualizar a documentação** do que mudou:
   - **este arquivo**: as seções Estado atual e Arquitetura sempre que o app ou a estrutura mudarem;
   - **`docs/`**: `spec.md` quando o comportamento muda, `deploy.md` quando o deploy ou o backend muda;
   - **`README.md`**: o que funciona, estrutura, próximos passos e limitações.
3. **Commitar** em Conventional Commits, um commit por assunto sempre que os arquivos permitirem.
4. **Dar push.**

Regras que não mudam: autor dos commits é o do `git config` do usuário e nunca entra trailer de atribuição; nunca commitar segredo (`.env`, chaves); sem `push --force` nem reescrever histórico publicado sem o usuário pedir. O push vai pra branch atual, e o merge de uma branch na `main` só quando o usuário pedir.

---

## Comandos

| Comando                                           | Efeito                                                          |
| ------------------------------------------------- | --------------------------------------------------------------- |
| `npm start`                                       | Sobe o Metro bundler e mostra o QR code do Expo Go              |
| `npm run android` / `npm run ios` / `npm run web` | Abre direto na plataforma                                       |
| `npm run build:web`                               | Gera `dist/`, o mesmo comando que a Vercel roda                 |
| `npx tsc --noEmit`                                | Checagem de tipos                                               |
| `npx expo-doctor`                                 | Confere configuração e versões do projeto (20 checagens)        |
| `npm run seed:sql`                                | Regenera `supabase/seed.sql` a partir do mock                   |
| `npm run verify:engine`                           | Verifica motor, filtros, storage, repositórios e serviço do Assistant contra os 14 carros do mock (488 checagens) |

Precisa de **Node 22.13 ou mais novo** (`.nvmrc` e `engines` pedem 22.x).

No Expo Go, o botão azul de engrenagem no canto é das ferramentas do Expo Go, não do app. Pra esconder: `EXPO_NO_DEV_MENU=1 npm start` (em fish: `env EXPO_NO_DEV_MENU=1 npm start`).

O que **não** existe neste repositório:

- **Sem test runner** (jest) **e sem lint** (ESLint, Prettier). `verify:engine` é um script com `tsx` que sai com código 1 se uma checagem falhar, e cobre só lógica pura. As telas são conferidas à mão.
- O arquivo de rotas tipadas `.expo/types/router.d.ts` só é gerado pelo servidor de desenvolvimento. Depois de criar ou renomear uma rota, rode `npx expo start` por alguns segundos antes do `tsc`, senão o `href` novo é recusado.

---

## Arquitetura

O comportamento do app está especificado em `docs/spec.md`, em português. O plano de deploy e do backend está em `docs/deploy.md`. As capturas do README ficam em `docs/screenshots/` (versão web, 390×844, inglês, tema escuro); refaça quando a interface mudar.

**Roteamento.** `expo-router` 58, baseado em arquivo, com rotas tipadas.

- `app/_layout.tsx` é a raiz. Monta os providers nesta ordem: `AppThemeProvider`, `LanguageProvider`, `AuthProvider`, `CarsProvider`, `BuildsProvider` (com o `sessionKey` da conta), com os repositórios de `src/data/repositories.ts`, e renderiza `<RootStack />`. `unstable_settings.anchor` mantém `(tabs)` como base da pilha.
- **Nativo no iOS, desenhado pelo app no resto.** A divisão é por arquivo `.ios.tsx` ao lado do base (usado por Android, web e pelo tsc): `(tabs)/_layout`, `account`, `navigation/RootStack`, `BottomSheet`, `RenameBuildModal`, `Toggle`, `tabBarSpace`. Ao mudar um, confira o par.
- `app/(tabs)/_layout.ios.tsx` usa `NativeTabs` (barra do sistema) e publica a aba ativa em `activeTab.ts`. `app/(tabs)/_layout.tsx` (Android e web) usa as tabs em JavaScript (`expo-router/js-tabs`) com `src/components/TabBar.tsx`: pílula flutuante a 21 px das bordas, **por cima do conteúdo**. Toda lista de tab soma `useTabBarSpace()` (de `tabBarSpace`, 0 no iOS) ao preenchimento do fim.
- Cada tab é um grupo com **o próprio `Stack`**, que é quem dá o header: `(catalog)`, `(builds)`, `(assistant)`, `(settings)`. As opções comuns (título grande, cores) vêm de `src/navigation/useTabStackOptions.ts`.
- Pra o título grande colapsar ao rolar, e pro sistema desenhar o desfoque sob o header, **a lista da tela precisa ser o primeiro filho da tela** (um Fragment, não uma `View` embrulhando). Foi a causa do título sobreposto no Catalog.
- A pilha raiz está em `src/navigation/RootStack`: no iOS é a nativa (gesto, vidro, conta como modal); no Android e na web é a em JavaScript (`expo-router/js-stack`, com `GestureHandlerRootView`), porque a nativa não deixa escolher duração nem curva. As opções comuns vêm de `useRootScreenOptions.ts`, que dá ao `(tabs)` um título dinâmico (`TAB_TITLES`); ao criar uma tab nova, inclua o nome ali.
- Na web a pilha em JavaScript precisa do `fitToWindow` (`useStackTransition.ts`) em todo `cardStyle`, e o `#root` do `public/index.html` precisa de `overflow: hidden`. Sem os dois, as telas internas deixam de rolar no celular.
- A tela de baixo fica montada (`detachPreviousScreen: false`). Na web a pilha não anima (`useStackTransition.web.ts`): quem move a tela é `PageSlide.web.tsx`, pela Web Animations API, e a saída é disparada pelo botão voltar que ele põe no header. O voltar do navegador troca sem animação, e o expo-router 58 não tem `beforeRemove`.
- `app/carDetails.tsx` e `app/configurator.tsx` ficam na raiz do Stack e cobrem a tab bar. O configurator recebe `carId` (nova build) ou `buildId` (editar).
- Na web o app é uma página única (`web.output: "single"`) e o HTML base é `public/index.html`. A faixa `#status-strip` de lá evita o desfoque do iOS 26 no app instalado; a cor dela, do `body` e do `theme-color` segue o tema do app (`applyWebChrome` no `ThemeProvider`), e os headers da web precisam usar `theme.background`.

**Idiomas.** `src/i18n/`.

- `useI18n()` devolve `t` (textos da interface), `ct` (tradução de texto do catálogo), `language` e `setLanguage`. A escolha fica no AsyncStorage (`garage64:language`); na primeira abertura vale o idioma do aparelho (português ou, no resto, inglês).
- O dado do carro **continua em inglês**, porque o motor e os filtros comparam esses valores. A tradução acontece só na hora de mostrar, pelo mapa `carText.ts` (chave é o texto em inglês). Texto novo no mock ou no catálogo de peças precisa de entrada ali, senão `verify:engine` falha.
- Regras puras não devolvem frase pronta: validação e contas devolvem chave (`ErrorKey`), o serviço do Assistant devolve o motivo (`AssistantFailure`) e o aviso de compatibilidade é montado na tela pelo `code`.

**Animações.** Tempos e curvas só em `src/theme/motion.ts` (spec, seção 9.1).

- Troca de aba: `useTabEnter` no componente de rolagem; em telas com FlatList, `TabList` (no iOS o estilo vai na lista, pra não quebrar o título grande; na web a FlatList ignora estilo animado e é embrulhada). `activeTab.ts` avisa por assinatura, sem estado do React, pra trocar de aba não renderizar telas de novo.
- Android: telas internas com `src/navigation/useStackTransition.ts`; folhas com `BottomSheet` (Modal, ou `inline` na rota transparente `account`).
- **Na web, animação nunca roda em JavaScript** (travava no celular): usar transição CSS (`components/motion/css.ts`) ou Web Animations. Por isso há pares `.web`: `useTabEnter`, `useSheetMotion`, `TabPill`, `PageSlide`, `useStackTransition`. `useShownAfterPaint` espera o primeiro desenho antes de iniciar a transição.
- Cores e interruptor: transições de 150 ms do Reanimated (`components/motion/transitions.ts`); `Toggle` é desenhado no Android e na web e é o `Switch` do sistema no iOS.
- "Reduzir movimento" (`useReducedMotion` do Reanimated): telas, folhas e barra não se movem.

**Desempenho e carregamento.**

- Foto de carro sempre por `src/components/CarImage.tsx` (`expo-image`, cache em disco, volta pra URL original se a variante falhar). `src/data/imageUrl.ts` mapeia cada foto do mock pra uma variante de 600 px (cards) e uma de 1024 px (destaque do detalhe, que mostra a pequena enquanto a grande chega); foto nova precisa de entrada ali.
- Carregamento é skeleton (`src/components/skeleton/`), nunca spinner ou texto. A web ainda tem um em `public/index.html`, antes do JavaScript.
- O repositório do Supabase guarda o último catálogo no AsyncStorage (`garage64:cars:v1`, `getCachedCars`).
- `app.json`: React Compiler ligado e `asyncRoutes: false` (bundle web único).

**Tema.** `src/theme/`.

- `colors.ts` é a **única** fonte de cor, com paleta dark e light. Os tokens descrevem o papel: `accent` é o amarelo de preenchimento, `accentText` é o amarelo quando é texto ou ícone (no claro vira um âmbar escuro, por contraste). O amarelo é um ouro de matiz 43; o limão anterior virava oliva ao escurecer. Nenhum hex fora deste arquivo.
- `tokens.ts` tem `spacing`, `radius` e a escala de `typography` (corpo 17, rótulo 15, legenda 13). A fonte é a do sistema, não há `fontFamily` em lugar nenhum.
- `ThemeProvider.tsx` guarda a preferência System, Light ou Dark no AsyncStorage e a espelha em `Appearance.setColorScheme`, pra os componentes nativos seguirem o app. `useTheme()` devolve a paleta; `useThemeController()` devolve também a preferência.
- Vidro do sistema só onde é nativo (iOS): barra de abas, botões do header, balão de filtro e controle segmentado (idioma em Settings e Sign in / Create account). O tema é escolhido em cartões (`OptionCardGroup`). **Os cards não usam vidro**: usam `SurfaceCard` (degradê com aro de 1 pt em degradê) e `PressHighlight` (clareia ao toque, sem escalar).
- Regra de estrutura dos cards: nunca depende do conteúdo. Nome e marca em uma linha, tipo e HP em linhas próprias no rodapé, e o card estica até a altura do vizinho da linha.

**Dados.**

- `Car` (`src/types/car.ts`) é aninhado em cinco grupos: `info`, `specs`, `performance`, `rules`, `history`. Todo acesso passa pelo grupo (`car.performance.hp`). `weight`, `torque` e `topSpeed` são pares de números: peso e velocidade são a mesma grandeza em duas unidades, torque é valor mais rotação.
- O catálogo é o mock `src/data/carsMoch.ts` (14 carros, somente leitura; o nome do arquivo tem erro de grafia herdado). As telas **não importam o mock**: leem por `useCars()` (`src/data/CarsProvider.tsx`), que usa um `CarsRepository` (`carsRepository.ts`). Com `EXPO_PUBLIC_SUPABASE_*` o `src/data/repositories.ts` troca pela implementação do Supabase (`src/supabase/carsRepository.ts`), com o mock como reserva se o banco falhar.
- `Build` (`src/types/build.ts`) referencia o carro por `carId`, nunca copia. `src/data/partsCatalog.ts` tem as opções do configurator e os coeficientes (o mock só tem um valor por campo, o de fábrica). `formatters.ts` formata por significado e `countries.ts` traduz o código ISO, os dois com o idioma como parâmetro.

**Motor.** `src/engine/`, funções puras sem React, todas cobertas por `scripts/verify-engine.ts`.

- `calculate.ts`: toda fórmula é uma razão contra a configuração de fábrica, então a de fábrica reproduz o mock exatamente. Coeficientes em `docs/spec.md` seção 5.5.
- `validate.ts`: aplica `car.rules` e devolve avisos. **Nunca bloqueia.** `aspiration.ts` normaliza o texto de aspiração (specs e rules escrevem diferente). `config.ts` dá a configuração de fábrica e as faixas dos sliders. `evaluate.ts` junta cálculo e avisos.
- `compare.ts`, `delta.ts`, `filterBuilds.ts`: barras do Compare, diferença contra a fábrica e filtro de builds.

**Builds.** `BuildsProvider` fala com um `BuildsRepository` (`list`, `save`, `remove`, por item). `src/supabase/` tem o cliente (`client.ts`, login anônimo), o mapeamento linha↔build (`buildRows.ts`) e o repositório remoto (`remoteBuildsRepository.ts`, puro e testado; `buildsRepository.ts` liga ao SDK). Na primeira leitura o remoto move as builds do aparelho pro banco (sobe uma vez e apaga a cópia local). SQL em `supabase/migrations/`, seed gerado por `npm run seed:sql`. A implementação local (`localBuildsRepository.ts`) usa o AsyncStorage sob a chave `garage64:builds:v1`, com uma fila de gravação. `buildFromDraft.ts` é a regra pura do id e da data de criação. `parseBuilds.ts` lê o JSON sem nunca quebrar o app.

**Contas.** Opcionais. `src/auth/accountActions.ts` tem as regras (puras, sobre a interface `AuthGateway`, testadas com SDK falso) e `src/supabase/authGateway.ts` liga ao Supabase. `AuthProvider` expõe `status`, `account`, `actions` e `sessionKey`, que muda quando os dados passam a ser de outra pessoa (builds são relidas e o chat é limpo). Convidado é um usuário anônimo; criar conta o converte e mantém as builds. `ensureUserId` nunca guarda o id. Nome e foto ficam em `user_metadata`; fotos no bucket `avatars`. UI em `src/components/account/` e `app/account.tsx`; o botão da foto entra no `headerLeft` de `useTabStackOptions`. Sem envio de e-mail (confirmação desligada).

**Filtros.** Um modelo neutro (`src/components/filters/types.ts`, montado por `filterModels.ts`) alimenta as duas formas de UI. `FilterControl` escolhe: no iOS, `NativeFilterMenu` (balão nativo ancorado no botão do header, um submenu por categoria); no Android e na web, `FilterToolbarButton` mais `FilterPanel` (balão no canto, sob o botão). Regra: **OU dentro de uma categoria, E entre categorias, categoria vazia não filtra** (`filterCars.ts`, `filterBuilds.ts`).

**Assistant.** `src/services/assistant.ts` (puro) tem a interface, o serviço offline e o HTTP; `src/services/index.ts` escolhe o HTTP só com `EXPO_PUBLIC_API_URL` e Supabase, mandando o token da sessão. O servidor é a função `api/assistant.ts` com a lógica em `server/assistant/` (validação, prompt com o catálogo e a data, Gemini com modelo principal e reserva, cota), testada por `verify:engine`. Segredos (`GEMINI_API_KEY`) nunca usam `EXPO_PUBLIC_`. A rewrite do `vercel.json` exclui `/api/`.

**Configuração.** `src/config/env.ts` lê as variáveis `EXPO_PUBLIC_*` (públicas, nunca segredo; veja `.env.example`).

**CI.** `.github/workflows/ci.yml` roda tsc, verify:engine, expo-doctor e o export da web em push na `main` e em pull request.

**Deploy.** `app.json` (identificador provisório `com.gustavothemyus.garage64`), `eas.json` (perfil `preview` gera APK), `vercel.json` (`buildCommand`, `outputDirectory: dist` e a rewrite de página única), `public/` (manifesto e ícones do PWA). O ícone do app (iOS, Android, web, splash) é o Mustang Shelby recortado sobre fundo preto (`assets/images/` e `public/`).

---

## Estado atual

- **Frontend da v1 completo**, com as 4 tabs da spec: Catalog (grade, filtros), Car Detail (7 blocos), Compare, Build Configurator (controles, resultado em tempo real, avisos de compatibilidade), Builds (editar, renomear, excluir, filtrar), Settings (tema, sobre, links) e Assistant (tela de chat completa).
- **Visual aprovado no iPhone** antes das mudanças de idioma, animação, componentes nativos e skeletons (Expo Go, SDK 58). O que veio depois foi conferido no navegador com um build local e pelos exports, **não em aparelho**; os arquivos `.ios.tsx` novos nunca rodaram num iPhone.
- **Interface em português e inglês**, incluindo os textos dos carros, com o seletor PT/EN em Settings. Conferida no navegador com um build local; não em aparelho.
- **Web:** o header é opaco. A web não tem título grande nem menu nativo do iOS (limite do navegador); o README indica o Expo Go como experiência completa.
- **Contas no ar**, testadas contra o projeto real: converter convidado, entrar juntando builds, sair, nome, senha, foto, permissões entre usuários, exclusão e primeiro nome no Assistant. A troca de e-mail foi conferida pelo autor com um endereço real; em teste automático ela falha com `@example.com` (`email_address_invalid`), então não dá pra testar com domínio fictício. A seleção e o recorte da foto não têm confirmação registrada em aparelho.
- **Em produção:** web na Vercel (`garage64-mobile.vercel.app`, deploy a cada push na `main`), Supabase, Assistant e CI. APK e iOS nativo não foram feitos.
- **Supabase no ar** (projeto `garage64`, login anônimo, RLS testado com dois usuários e builds do aparelho migradas). Sem as variáveis `EXPO_PUBLIC_SUPABASE_*` o app segue local. Configuração em `README.md` (Database setup). A web na Vercel e o Expo Go usam o mesmo banco; convidados são um usuário diferente em cada aparelho.
- **Sem variáveis, tudo roda local:** catálogo é o mock, builds ficam no aparelho e o Assistant responde que está offline.
- **Assistant parado desde 2026-12-16:** o Gemini responde 402 (créditos pré-pagos zerados na conta de cobrança da chave); resolver é ação no AI Studio, sem mudança de código. Antes disso, no ar (Gemini, camada gratuita; escopo automotivo amplo, `gemini-3.6-flash` com reserva no flash-lite, sem busca na internet; responde no idioma da última mensagem). Testado em produção: respostas, recusa de assunto fora de carros, limite diário por usuário (429) e tabela de uso inacessível pela API. Chat conferido pelo autor.
- **Depende de backend e ainda não existe:** recuperação de senha (precisa de SMTP) e cálculo no servidor (fase 3).
- **Verificações no último commit:** `tsc` limpo, `expo-doctor` 20/20, `verify:engine` 488/488 e os exports de iOS, Android e web passam.

---

## Dívida conhecida

- **Não existe utility-class CSS neste projeto.** Sem NativeWind nem Tailwind. `className` **não funciona**: toda estilização é `StyleSheet.create`.
- **O Expo Go só abre o SDK mais recente.** Quando sair um SDK novo e o Expo Go da loja atualizar, o projeto precisa subir de SDK pra continuar abrindo lá.
- **Imagens dos carros vêm de URLs de terceiros**, sem garantia de continuarem no ar e fora da licença do repositório. Há cache no aparelho, mas hospedar as próprias resolve.
- **Dado contraditório no mock:** `canChangeTraction` é `false` nos 14 carros, mas o Supra aceita AWD. Ligar AWD nele mostra o aviso mais restritivo (`docs/spec.md`, seção 11 item 12).
- **O balão de filtro do iOS volta ao menu principal depois de cada escolha múltipla.** É uma limitação documentada do `unstable_keepPresented` do Expo.
- **O identificador do app é provisório** e não muda depois de publicado.
- **Sem teste automático de interface.** Só a lógica pura é verificada por script.
