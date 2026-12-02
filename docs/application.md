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
| `npm run android` | Android emulator                      |
| `npm run lint`    | Lint with `expo lint`                 |

## Structure

- `src/`: application source (file-based routing via Expo Router)
- `assets/`: images and static assets
- `app.json`: Expo configuration
