# Garage64: deploy e backend

> Estado em 2026-11-27: web, banco, Assistant e integração contínua em produção. Faltam o APK Android, a recuperação de senha e o cálculo no servidor.

---

## 1. Visão geral

```
Navegador ou Expo Go  --HTTPS-->  Supabase (Postgres + Auth + Storage)
        |
        +------------HTTPS-->  Função /api/assistant (Vercel)  -->  Gemini
                                          |
                                          +--> Supabase (sessão e cota)
```

| Parte | Estado | Onde |
| --- | --- | --- |
| Web | no ar | `https://garage64-mobile.vercel.app` |
| Banco | no ar | projeto Supabase `garage64` |
| Contas | no ar | `src/auth/`, migration `0003` |
| Assistant | no ar | `api/assistant.ts`, `server/assistant/` |
| CI | no ar | `.github/workflows/ci.yml` |
| APK Android | não feito | `eas.json` pronto |
| iOS nativo | não feito (opcional) | |

---

## 2. Variáveis

| Variável | Onde definir | Pública? |
| --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL` | `.env` e Vercel | sim |
| `EXPO_PUBLIC_SUPABASE_ANON_KEY` (a publishable key) | `.env` e Vercel | sim, quem protege os dados é o RLS |
| `EXPO_PUBLIC_API_URL` | `.env` e Vercel | sim |
| `GEMINI_API_KEY` | Vercel (e `.env` pra testar o servidor local) | **não** |
| `GEMINI_MODEL` | opcional, mesmo lugar da chave | não |

- Variável `EXPO_PUBLIC_*` entra no bundle durante o build: mudou, precisa de **Redeploy** (em Production, sem cache). Na Vercel ela é do tipo "config", não "secret".
- A chave secreta do Supabase (`service_role`) não é usada em lugar nenhum.

---

## 3. Web (Vercel)

O projeto da Vercel aponta pro repositório e publica a cada push na `main`.

| Campo | Valor |
| --- | --- |
| Root Directory | a raiz |
| Framework Preset | **Other** |
| Build, Output e Install | padrão do painel; o `vercel.json` define `npm run build:web` e `dist` |
| Node.js | fixado por `"engines": { "node": "22.x" }` |

- `web.output: "single"`: uma página só. A rewrite do `vercel.json` manda tudo pra `/`, **menos `/api/`**, que são as funções.
- PWA: `public/manifest.json`, ícones e `public/index.html`. Sem service worker.
- A web usa a barra de abas e as animações desenhadas pelo app (as mesmas do Android), com header opaco e `confirm` do navegador. Sem vidro e sem componentes nativos do iOS. O export gera um bundle único (`asyncRoutes: false`), pra trocar de tela não esperar outro arquivo baixar.
- App instalado no iPhone (iOS 26+): o sistema desfoca o topo da tela se não houver um elemento fixo e opaco ali. O `public/index.html` tem a faixa `#status-strip` pra isso e usa a barra de status `default`; a cor segue o tema do app (`ThemeProvider`). A mudança da barra de status só vale depois de adicionar o ícone de novo à tela de início.
- Conferir localmente: `npm run build:web` e `npx expo serve`.

---

## 4. Banco (Supabase, spec fase 2)

- Tabelas em `supabase/migrations/0001_init.sql`: `cars` (o próprio tipo `Car` em `jsonb`, leitura pública, sem escrita pela API) e `builds` (chave `(user_id, id)`, `id` em texto porque o app gera o próprio; RLS por `auth.uid()`). O arquivo traz os `grant` explícitos, então funciona com a opção "Grant API access to new tables automatically" desligada.
- Seed: `supabase/seed.sql`, gerado por `npm run seed:sql` a partir de `src/data/carsMoch.ts`.
- Auth anônima ligada no painel (Authentication, Sign In / Providers).
- No app, `src/data/repositories.ts` escolhe Supabase quando as duas variáveis existem. O catálogo cai no mock se o banco falhar; as builds do aparelho são movidas pro banco na primeira leitura.
- Projetos grátis podem ser pausados por inatividade; conferir a regra atual no painel.

### Contas

1. Authentication, Sign In / Providers, provedor **Email**: **desligar "Confirm email"** e "Secure email change" e definir a senha mínima em 8. Ligar também "Allow manual linking".
2. Rodar `supabase/migrations/0003_accounts.sql`: bucket público `avatars` (2 MB, cada conta grava só na própria pasta) e a função `delete_account()`.

- Criar conta a partir de um convidado usa `updateUser` e mantém o id do usuário, então as builds continuam.
- Nome e URL da foto ficam em `user_metadata`.
- Troca de e-mail: funciona com endereço real. Com `@example.com` o Supabase responde `email_address_invalid`, então testes automáticos não cobrem esse fluxo no projeto real.
- Sem envio de e-mail: o serviço padrão do Supabase só entrega para a equipe do projeto. Para ter confirmação e recuperação de senha é preciso configurar um SMTP próprio.

**Falta:** recuperação de senha e, sem conexão, mostrar as últimas builds em vez de uma lista vazia.

---

## 5. Assistant (spec fase 4)

Função da Vercel neste repositório. Contrato de `POST /api/assistant`:

```
cabeçalho: Authorization: Bearer <token da sessão do Supabase, de convidado ou de conta>
corpo:     { "messages": [{ "role": "user" | "assistant", "text": string }] }
           (histórico em ordem, terminando na mensagem nova do usuário, com até 2000 caracteres)
resposta:  200 { "reply": string }
erro:      400 corpo inválido, 401 sem sessão, 429 limite diário, 502 falha no banco ou no Gemini,
           405 outro método, 503 função sem variáveis
```

- Interactions API, `store: false`, `thinking_level: "medium"`.
- Modelo principal `gemini-3.6-flash` (troca por `GEMINI_MODEL`), com até 18 s. Se falhar, `gemini-3.5-flash-lite` com até 12 s. O app espera 45 s.
- **402 "prepayment credits are depleted"** nos logs: o projeto da chave está ligado a uma conta de cobrança pré-paga sem saldo. O modelo reserva falha junto. Voltar pra camada gratuita desligando a cobrança do projeto (ou criando a chave num projeto sem cobrança) e, se a chave mudou, atualizar `GEMINI_API_KEY` na Vercel e fazer Redeploy.
- O `gemini-3.8-flash` ficou de fora: em 2026-11-27 respondeu 503 (alta demanda) em todas as tentativas. Vale testar de novo no futuro por `GEMINI_MODEL`.
- Sem busca na internet: a busca do Google não está na camada gratuita. A instrução leva a data do dia e pede o ano de referência em números que mudam.
- Só as últimas 20 mensagens vão pro modelo.
- Para quem tem conta, a função lê o usuário em `/auth/v1/user` e põe só o primeiro nome (letras, até 30) na instrução do modelo.
- Cota em `supabase/migrations/0002_assistant_quota.sql`: 30 por usuário e 500 no total por dia, zerando às 00:00 UTC. Pra mudar, editar as constantes e rodar o arquivo de novo.
- CORS libera o domínio do site e `localhost`. O app nativo não usa CORS.
- Camada gratuita: o Google pode usar e revisar o conteúdo, e os termos exigem 18 anos ou mais e falam em uso profissional. Ler os termos antes de divulgar o chat.
- O erro detalhado aparece só nos logs da função, no painel da Vercel.

O cálculo no servidor (spec fase 3) não foi feito: `src/engine` roda no aparelho.

---

## 6. Integração contínua

`.github/workflows/ci.yml`, a cada push na `main` e pull request, em Node 22: `npm ci`, `tsc --noEmit`, `verify:engine`, `expo-doctor` e o export da web. O `expo-doctor` reprova quando o Expo publica patch novo; resolver com `npx expo install --fix`.

---

## 7. APK Android (não feito)

1. `npm install --global eas-cli`, `eas login` e `eas init`.
2. Confirmar o `android.package` (`com.gustavothemyus.garage64`, **provisório**; não muda depois de publicado).
3. Definir as variáveis `EXPO_PUBLIC_*` no ambiente do EAS, senão o APK sai em modo local.
4. `eas build -p android --profile preview`. A página do build tem o link do APK.

Atualização só de JavaScript sem novo APK: `expo-updates` e `eas update`. O plano grátis do Expo limita builds e tem fila; conferir os valores atuais.

## 8. iOS nativo (opcional)

Exige Apple Developer Program (US$ 99 por ano) e TestFlight. Até lá o iPhone usa a web ou o Expo Go.

---

## 9. Custos e riscos

- Vercel, Supabase, Gemini e Expo estão nos planos grátis. Os limites podem mudar.
- O Expo Go só abre o SDK mais recente: quando sair um novo, o projeto precisa subir de SDK. Web e APK não sofrem com isso.
- As imagens dos carros são URLs de terceiros (quebra e direitos autorais, spec §11 item 7). Mover pro Supabase Storage resolve.
