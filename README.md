# Garage64 Mobile

A car catalog and build configurator for enthusiasts: JDM, muscle, classics, track and street. You browse a catalog, open a full spec sheet, compare two cars, tune a build and watch the numbers recalculate, then save it.

Built with React Native and Expo, in TypeScript.

> **Status: live.** The web version runs at [garage64-mobile.vercel.app](https://garage64-mobile.vercel.app), with the catalog and the saved builds in Supabase and a chat assistant answered by Google Gemini. For the full iOS look, run it in Expo Go. Accounts are optional. Password recovery, server side calculation and a published native app are not built. See [Next steps](#next-steps).

---

## Screenshots

The web version at phone size, dark theme, in English. On iOS the app uses the system tab bar, menus, sheets and switches instead (see [Web or Expo Go](#web-or-expo-go)). The car photos come from third party sources.

<table>
  <tr>
    <td align="center"><img src="docs/screenshots/catalog.jpg" width="240" alt="Catalog screen"><br><sub>Catalog</sub></td>
    <td align="center"><img src="docs/screenshots/filters.jpg" width="240" alt="Filters screen"><br><sub>Filters</sub></td>
    <td align="center"><img src="docs/screenshots/car-detail.jpg" width="240" alt="Car detail screen"><br><sub>Car detail</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/compare.jpg" width="240" alt="Compare screen"><br><sub>Compare</sub></td>
    <td align="center"><img src="docs/screenshots/configurator.jpg" width="240" alt="Build configurator screen"><br><sub>Build configurator</sub></td>
    <td align="center"><img src="docs/screenshots/builds.jpg" width="240" alt="Saved builds screen"><br><sub>Saved builds</sub></td>
  </tr>
  <tr>
    <td align="center"><img src="docs/screenshots/assistant.jpg" width="240" alt="Assistant screen"><br><sub>Assistant</sub></td>
    <td align="center"><img src="docs/screenshots/settings.jpg" width="240" alt="Settings screen"><br><sub>Settings</sub></td>
    <td align="center"><img src="docs/screenshots/account.jpg" width="240" alt="Account screen"><br><sub>Account</sub></td>
  </tr>
</table>

---

## Why this project exists

Two goals. Learning comes first.

The main reason is to learn React Native and Expo by building something real instead of following tutorials. Many decisions here were made to be understood rather than to be quick.

The second reason is portfolio. Other people are meant to read this, so the reasoning gets written down as the work happens.

The behavioral spec lives in [`docs/spec.md`](docs/spec.md) and is the source of truth for what the app should do. It is written in Portuguese.

---

## What works today

**Catalog.** A responsive grid of car cards with a press animation. The column count adapts to screen width: 2, 3 or 4. The header button filters by brand, country and type. On iOS it opens a native menu anchored to the button, with one submenu per category. On Android and the web it opens a balloon in the corner, under the button. Values inside one category add up and categories narrow each other, so Nissan plus Toyota plus Sports Coupe shows the sports coupes of those two brands. "Clear all" resets it.

**Car Detail.** Hero image, identification, type, performance tiles, the full factory spec sheet, curiosities and media appearances (long ones wrap inside their chips). Fields come from the data and are formatted by what they mean: weight is kilograms and pounds, torque is a value at an RPM.

**Compare.** Pick another car and see bars for power, torque, top speed, acceleration, consumption and weight. The better car fills the bar in green. The other car is green up to its own level and red up to the other car's level.

**Build Configurator.** Sliders for displacement and valves, switches for all-wheel drive and nitrous, and single choice lists for aspiration, transmission, wheels, brakes and steering. Every control starts at the factory value. Power, torque, top speed, acceleration and consumption recalculate on every change, with the difference against factory. If the car's own rules reject a choice, the build shows a warning with the reason and can still be saved.

**Builds.** Saved builds in one-per-row cards, stored in Supabase under your account (or under an anonymous guest), or only on the device when Supabase is not configured. Tap to edit, rename, delete, and filter by base car, brand, power range and compatibility.

**Accounts.** Optional. A profile photo button sits at the top left of every tab and opens the account screen: create an account or sign in with email and password, choose a photo (or keep your initials), change name, email and password, sign out or delete the account. Builds made as a guest come with you.

**Settings.** Language (Portuguese or English), theme as three cards (Automatic, Light, Dark), project and author info, and links to GitHub, LinkedIn and the source code.

**Languages.** The whole interface, including the car texts, is available in Portuguese and English. On first launch it follows the device.

**Assistant.** A chat about anything automotive (cars, mechanics, history, motorsport, the market), answered by Google Gemini through `POST /api/assistant`, a Vercel function in this repository. It replies in the language you write in, knows the app catalog, allows 30 questions per user per day, and answers that it is offline when the API is not configured.

**Theme.** Every color comes from one token set with a real light and dark palette. Components hold no hardcoded colors.

### Native on iOS, drawn by the app elsewhere

On iOS the app uses the system components wherever there is one, with their own animations and Liquid Glass on iOS 26 and later: tab bar, screen transitions, header buttons, filter menu, account modal, car picker sheet, rename alert and switches. Android and the web have no Liquid Glass, so the app draws them: a floating pill tab bar 21 px from the edges, with a highlight that slides to the chosen tab, a filter balloon, bottom sheets and animated screen transitions. All of it stops moving when the device asks to reduce motion.

While data loads the screens show skeletons in the shape of the content.

Cards are not glass. They use the Garage64 surface: a subtle gradient fill with a 1 pt gradient rim that is light at the top left corner and fades toward the bottom right, the same on every platform. A card never depends on its content for its structure, so cards in the same grid row always have the same height. Pressing a card lightens it very slightly (about 150 ms in, 120 ms out) instead of scaling it.

---

## Tech

| Layer | Choice |
| --- | --- |
| App | React Native `0.88`, React `19.3`, Expo SDK `58` |
| Language | TypeScript `6`, `strict` |
| Routing | `expo-router` `58`, file based, typed routes; native tabs and stack on iOS, JavaScript ones with custom transitions on Android and web |
| Data | Supabase (Postgres, anonymous and email auth, Storage for photos, Row Level Security), with a local mock of 14 cars as fallback |
| Storage | Supabase for builds; AsyncStorage for the theme preference, the auth session and the local mode |
| Assistant | A Vercel function that calls the Gemini API |
| Styling | `StyleSheet`, a central theme module, Reanimated for motion |
| Performance | React Compiler, `expo-image` with disk cache and small card images, one web bundle, cached catalog |
| Delivery | Web on Vercel, CI on GitHub Actions |

### Project structure

```
app/                       routes (expo-router)
  (tabs)/                  bottom tabs
    (catalog) (builds) (assistant) (settings)   one Stack per tab
  carDetails.tsx           car detail
  configurator.tsx         build configurator
  account.tsx              sign in, sign up and profile
src/
  auth/                    account rules, validation and the session provider
  components/              shared UI, plus account/, detail/, configurator/, chat/ and filters/
  data/                    car mock, catalog repository and provider, repository selection, parts catalog, formatters
  config/                  environment variables
  engine/                  calculation, compatibility rules, comparison, filters
  i18n/                    interface and car texts in Portuguese and English
  storage/                 builds repository, provider and parsing
  supabase/                client, anonymous sign-in and the database repositories
  services/                assistant client (offline unless the API and Supabase are configured)
  theme/                   color tokens, spacing, typography, theme provider
  types/                   Car and Build models
  navigation/ utils/       shared header options and small helpers
api/ server/               the assistant function (Vercel) and its logic
supabase/                  SQL migrations and the generated catalog seed
scripts/                   the checks (verify-engine) and the seed generator
public/                    web manifest and icons, copied into the web build
docs/                      spec (Portuguese), deployment plan and the README screenshots
app.json eas.json          Expo and EAS Build configuration (Android APK profile)
vercel.json .env.example   web hosting and environment variables
```

The `Car` model is nested in five groups: `info`, `specs`, `performance`, `rules` and `history`. Every field is read through its group, for example `car.specs.engine`. A `Build` references its car by id and never copies it.

The calculation is a simple model of my own, not real performance data. Every formula is a ratio against the factory configuration, so the factory build reproduces the mock exactly. The coefficients are written in section 5.5 of the spec.

---

## Web or Expo Go

The app opens in two ways, and they are not the same experience.

| | Web (`garage64-mobile.vercel.app`) | Expo Go (iOS) |
| --- | --- | --- |
| Install | none, or "Add to Home Screen" | Expo Go from the App Store, then the QR code |
| Tab bar | the app's floating bar | the system tab bar |
| Header | opaque header, no large title | native header with large title that collapses on scroll, glass buttons |
| Filters | balloon in the corner | native iOS menu anchored to the button |
| Language switch | app drawn | native segmented control |
| Switches, account, car picker, rename | app drawn | system switch, modal, sheet and alert |
| Saved builds | tied to the browser | tied to the app, separate from the browser |

A browser cannot draw the glass buttons, the large title or the native menus, so the web version looks a little different. **For the complete experience, run it in Expo Go.** The web version is for sharing a link with someone who has nothing installed.

## Running it

You need Node 22.13 or newer.

```bash
npm install
npm start          # Metro bundler and the Expo Go QR code
npm run web        # run in a browser
npm run android    # open on Android
npm run ios        # open on iOS
```

Open the QR code with Expo Go from the app store. This project targets Expo SDK 58, which is what the store version of Expo Go runs. Expo Go only supports the latest SDK, so when a newer SDK ships and Expo Go updates, the project has to be upgraded to keep opening there.

In Expo Go a blue gear button floats over the top right corner of the app. It belongs to Expo Go's developer tools, not to this app, and it can cover the header buttons. To hide it, start the project with `EXPO_NO_DEV_MENU=1` (documented for SDK 58 and later). In fish: `env EXPO_NO_DEV_MENU=1 npm start`.

Checks:

```bash
npx tsc --noEmit        # types
npx expo-doctor         # project configuration
npm run verify:engine   # engine, filters, storage, repositories and the assistant, client and server
```

There is no test runner and no linter. `verify:engine` covers the calculation, the filters, the storage parsing, both builds repositories (the remote one with a fake table) and the assistant (request validation, prompt, quota and HTTP statuses with a fake network). The screens themselves are checked by hand. GitHub Actions (`.github/workflows/ci.yml`) runs these checks and the web export on every push to `main` and every pull request.

---

## Next steps

In the order I plan to do them. Deployment details are in [`docs/deploy.md`](docs/deploy.md).

1. **Password recovery**, which needs a custom email (SMTP) service.
2. **Host the car images myself** instead of loading third party URLs.
3. **Android APK** with `eas build -p android --profile preview`. Confirm the app identifier `com.gustavothemyus.garage64` first, because it cannot change after publishing.
4. **Server side calculation** (spec phase 3).
5. **Native iOS build through TestFlight** (optional, needs a paid Apple developer account).

---

## Configuration

Without any configuration the app runs fully local: mock catalog, builds on the device, assistant offline. To turn on the backend pieces, copy `.env.example` to `.env` and set the same variables in the Vercel project.

| Variable | Used by | Effect |
| --- | --- | --- |
| `EXPO_PUBLIC_SUPABASE_URL`, `EXPO_PUBLIC_SUPABASE_ANON_KEY` | app and server | the catalog and the builds in Supabase. Both must be set, otherwise the app stays local |
| `EXPO_PUBLIC_API_URL` | app | the assistant, through `POST /api/assistant`. Needs the Supabase variables too |
| `GEMINI_API_KEY` | server only | the key the assistant function uses |
| `GEMINI_MODEL` | server only, optional | replaces the main model, `gemini-3.6-flash` |

Everything named `EXPO_PUBLIC_*` ends up in the app bundle and is public. Never put a secret key there. Restart the dev server after editing `.env`, and redeploy after editing variables in Vercel.

The catalog and the builds are read through two small interfaces, `CarsRepository` and `BuildsRepository`. `src/data/repositories.ts` picks the implementation. No screen knows which one is in use.

### Database setup

1. Create a free project at supabase.com.
2. In the project, open Authentication, then Sign In / Providers, and turn on **Anonymous sign-ins**.
3. Open the SQL Editor and run `supabase/migrations/0001_init.sql`, then `supabase/seed.sql` (it holds the 14 cars; regenerate it with `npm run seed:sql` after editing the mock).
4. Copy the project URL and the publishable key (Project Settings, API Keys) into the two Supabase variables. The key is public by design: Row Level Security keeps each user's builds private. Never use the secret or `service_role` key.
5. The first run signs in anonymously and uploads the builds that were already saved on the device, once.

If the database is unreachable, the catalog falls back to the local mock. The builds list does not: it shows empty until the connection is back.

### Accounts setup

1. In Supabase, open Authentication, Sign In / Providers, **Email**: turn **Confirm email** and **Secure email change** off and set the minimum password length to 8. Also turn on **Allow manual linking**.
2. Run `supabase/migrations/0003_accounts.sql` in the SQL Editor of the same project.

### Assistant setup

1. Create a key at aistudio.google.com (Get API key). The free tier is used; Google may use and review what is sent to it, and its terms require users of the API to be 18 or older.
2. Run `supabase/migrations/0002_assistant_quota.sql` in the Supabase SQL Editor.
3. In Vercel, add `GEMINI_API_KEY` (without the `EXPO_PUBLIC_` prefix) and `EXPO_PUBLIC_API_URL` (the site address, no trailing slash), then redeploy.
4. For Expo Go, add `EXPO_PUBLIC_API_URL` to `.env`.

Models: `gemini-3.6-flash` answers, and `gemini-3.5-flash-lite` takes over when it is busy, slow or out of free quota. Both use medium thinking.

Limits: 30 questions per user and 500 in total per day, resetting at 00:00 UTC. Messages have up to 2000 characters. Gemini's free tier has its own limits, shown in AI Studio.

---

## Known limitations

**The calculation is simulated.** It is a plain model, not measurements. It is easy to tune, but the numbers are not real.

**Guest builds belong to one device.** Each browser or app is a different anonymous guest. Clearing its data loses access to the builds. Sign in to see the same builds everywhere.

**Accounts have no email.** The address is not verified and there is no password recovery: a forgotten password means a lost account. Profile photos are public to anyone with the link.

**The Assistant can be wrong and has no live data.** Answers come from a language model on a free tier, with daily limits. Google Search is not available on that tier, so figures that change over time (fleet size, prices, laws) come from the model's training, may be outdated or differ between answers. The conversation is not saved.

**Car images come from third party URLs.** They are cached on the device after the first load, but can disappear at the source and are not covered by the license.

**One data contradiction.** Every car has `canChangeTraction` set to false, but the Supra allows all-wheel drive. Turning it on shows the stricter warning. It is listed in the spec so the data can be fixed.

**The web build has no Liquid Glass and no native iOS menus.** It uses an opaque header and solid surfaces. This is a limit of browsers, not a bug (see [Web or Expo Go](#web-or-expo-go)).

**The iOS filter menu closes its submenu after each choice.** To let you pick several brands without the menu closing, it stays open after a tap, but iOS rebuilds it each time, so the open submenu collapses back to the main menu. This is a documented limit of the Expo menu API.

---

## License

Released under the MIT License. See [`LICENSE`](LICENSE) for the full text.

The license covers the code in this repository. Car images are loaded by URL from third party sources and are not covered by it.
