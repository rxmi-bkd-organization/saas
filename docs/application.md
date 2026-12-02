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
| `npm start`       | Expo dev server (QR code for Expo Go) |
| `npm run ios`     | iOS simulator                         |
| `npm run ios:device` | Native build installed on a connected iPhone (`expo run:ios --device`; needs Xcode and a signing team) |
| `npm run android` | Android emulator                      |
| `npm run lint`    | Lint with `expo lint`                 |
| `npm run format` | Format `src/` with Prettier (config in `application/.prettierrc`) |
| `npm run format:check` | Check formatting without writing, for CI |

## Configuration

The backend URL comes from the `EXPO_PUBLIC_API_BASE_URL` environment variable. There is no default: if it is missing, the app throws at startup.

Copy the example and adjust it (`.env.local` is git-ignored):

```bash
cd application
cp .env.local.example .env.local
```

`localhost` does not reach the backend from a simulator or a device:

| Target               | Value                                              |
| -------------------- | -------------------------------------------------- |
| iOS simulator        | `http://localhost:8080` works, or the LAN IP       |
| Android emulator     | `http://10.0.2.2:8080` (host alias)                |
| Physical device      | `http://<LAN IP of your machine>:8080`             |

Restart the dev server (`npm start`) after changing the file.

## Structure

- `src/`: application source (file-based routing via Expo Router)
  - `src/shared/`: code used by several features (HTTP client, error classes in `api/`, token storage in `storage/`, configuration)
- `assets/`: images and static assets
- `app.json`: Expo configuration
