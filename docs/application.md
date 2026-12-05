# Application (Expo)

The mobile application lives in `application/`. It was generated with `npx create-expo-app@latest application` (Expo SDK 58, default template with Expo Router).

## Requirements

- Node.js (LTS) and npm
- Xcode (iOS simulator), Android Studio (Android emulator), or the Expo Go app on a physical device

## Setup

```bash
cd application
npm install
```

## Running

| Command           | Target                                |
| ----------------- | ------------------------------------- |
| `npm start`       | Expo dev server (QR code for a development build; Expo Go lacks the AsyncStorage native module) |
| `npm run ios`     | Native build run on the iOS simulator (`expo run:ios`; needs Xcode) |
| `npm run ios:device` | Native build installed on a connected iPhone (`expo run:ios --device`; needs Xcode and a signing team) |
| `npm run android` | Native build run on the Android emulator (`expo run:android`; needs Android Studio) |
| `npm run prebuild` | Generate the native `ios/` and `android/` projects (`expo prebuild`; both folders are git-ignored) |
| `npm run lint`    | Lint with `expo lint`                 |
| `npm run format` | Format `src/` with Prettier (config in `application/.prettierrc`), which also sorts imports (`@trivago/prettier-plugin-sort-imports`: third-party, then `@/`, then relative, one blank line between groups) |
| `npm run format:check` | Check formatting without writing, for CI |

## Configuration

The backend URL comes from the `EXPO_PUBLIC_API_BASE_URL` environment variable. There is no default: if it is missing, the app throws at startup.

Two committed files hold the values, and Expo picks one by mode (they contain no secrets: `EXPO_PUBLIC_*` values are inlined in the bundle and readable by anyone):

- `application/.env.development`: used by `npm start`. It currently points at a LAN IP (`http://192.168.1.42:8080`), which only works on that network; change it to reach your own machine.
- `application/.env.production`: used by production-mode runs and builds (`expo start --no-dev`, `expo export`, EAS builds). Set it to the real backend URL, which must be HTTPS.

To target another backend (for example your LAN IP on a physical device), edit `.env.development`; do not commit that change.

`localhost` does not reach the backend from a simulator or a device:

| Target               | Value                                              |
| -------------------- | -------------------------------------------------- |
| iOS simulator        | `http://localhost:8080` works, or the LAN IP       |
| Android emulator     | `http://10.0.2.2:8080` (host alias)                |
| Physical device      | `http://<LAN IP of your machine>:8080`             |

Restart the dev server with `npx expo start -c` after changing an env file: the values are inlined and cached.

## Authentication

- A User logs in with email and password against `POST /api/v1/public/mobile/security/login`, which returns an Access Token. There is no refresh token: when it expires, the User logs in again.
- The Access Token is stored in secure device storage (`expo-secure-store`) and held in memory. The password is never stored.
- The auth store (`src/features/auth/auth-store.ts`, built on Zustand) owns the `isAuthenticated` flag, plus the current User, `restore` (the startup check), `signIn` and `signOut`. There is no provider: components read it with selectors (`useAuthStore((state) => state.user)`) and code outside React can use `useAuthStore.getState()`. The Access Token is not in the store; secure storage stays its only source.
- Routes are gated with Expo Router protected routes: the `(auth)` group (`login`, `forgot-password`) for signed-out Users, the `(app)` group for signed-in Users. Deep links to the gated area are refused while signed out. The splash screen stays visible until the root layout (`src/app/_layout.tsx`) has restored the stored Access Token check and the stored language.
- The HTTP client (`src/shared/api/backend.ts`, built on axios) owns the base URL and attaches the `Authorization: Bearer` header read directly from the secure token storage (`src/shared/storage/token-storage.ts`) on each request, so storage is the single source of truth. It exports the configured axios `backend` instance; feature API files call it directly and always return the axios response (`AxiosResponse<T>`); callers read `.data`. Each feature owns its endpoints in a `<feature>-api.ts` file and its types in `models/`, one file per model. Each error class has its own file in `src/shared/api/errors/` (`ApiError`, `NetworkError`). To add an endpoint, add a typed function in the owning feature's API file. There is no global 401 handling: only the startup check clears the session on a 401.
- At startup the stored token is checked with `GET /api/v1/mobile/users/me`. A 401 deletes it; any other failure (such as an unreachable server) keeps it and leaves the User signed out on the login screen. There is no retry screen.
- The gated area shows the User's profile (from the current-user endpoint) and a log out action. Logging out deletes the stored token; it is client-only.
- Any login failure shows one generic error message; the screen does not tell failure causes apart.
- Password Reset: the login screen links to `forgot-password`, where the User enters an email and the app calls `POST /api/v1/public/mobile/security/send-forgotten-password-email` (the mobile twin of the web endpoint: same behavior, but outside the web chain that enforces CSRF). The email contains a link to the Web Client, where the User chooses the new password; the Mobile Client has no reset screen and no deep link. Any failure shows one generic error message; the screen does not tell failure causes apart. Success shows a confirmation naming the email.

## Internationalization

- The Mobile Client is translated into English (`en`, the fallback) and French (`fr`) with `i18next` and `react-i18next`. The Web Client is not covered.
- Translations are typed TypeScript objects in `src/features/internationalization/locales/`, one namespace per locale, with keys grouped by feature (`auth.login.title`). `en.ts` defines the key shape and `fr.ts` is typed against it, so a missing or extra key in `fr.ts` fails `tsc`. Keys passed to `t()` are not type-checked: a misspelled key shows up as the raw key at runtime. `i18n.ts` configures the global i18next instance with `i18n.use(initReactI18next).init()`, as the react-i18next documentation describes. It is synchronous (bundled resources, `initAsync: false`) and starts in English. The language store imports it, so the init runs at app load, before the root layout renders anything. The language store (`language-store.ts`) applies the language to it with `changeLanguage` when it restores the stored language and on every change, so the two never drift apart. There is no provider. Components read text with `useTranslation()`.
- The User picks the language (`en` or `fr`). The choice is kept in a Zustand store (`language-store.ts`) and persisted with `@react-native-async-storage/async-storage` (`language-storage.ts`). Until the User has picked one, the app is in English; the device language is not used. Changing it applies immediately, without a restart.
- `LanguagePicker` is a native `Picker` from `@expo/ui` (default menu appearance; English, Français, each language named in itself) on the profile screen. The splash screen stays visible until the stored language has been applied, so there is no flash of the wrong language.
- Dates are formatted with the active language. The role is shown as the raw API value. Server-provided text is not translated: the login error is a single generic client-side message, and no `Accept-Language` header is sent.
- To add a language: add `locales/<code>.ts` typed against `en`, and register it in `i18n.ts` and `languages.ts`.
- Adding AsyncStorage (native module) requires rebuilding a development build.

## Structure

- `src/`: application source (file-based routing via Expo Router)
  - `src/app/`: routes only, as thin files that render a screen from `src/features/`. Route groups: `(auth)` for signed-out screens, `(app)` for signed-in screens (`profile`, with `index` redirecting `/` to it), each with its own `_layout.tsx`
  - `src/features/`: one folder per feature, each with its API file, `models/` (one file per model) and feature code
    - `auth/`: auth store, `screens/` (login, forgot password), login API, `models/`
    - `internationalization/`: i18next setup, translations (`locales/`), supported languages, language store and storage, and `components/` with the `LanguagePicker` used on the profile screen
    - `users/`: `screens/` (profile), current-user API, `models/` (`User`, `Role`)
  - `src/shared/`: code used by several features (HTTP client, error classes in `api/`, token storage in `storage/`, configuration)
- `assets/`: images and static assets
- `app.json`: Expo configuration
