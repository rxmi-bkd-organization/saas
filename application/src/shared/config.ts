const apiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_BASE_URL is not set. Define it in application/.env.local (see docs/application.md).",
  );
}

export const API_BASE_URL: string = apiBaseUrl;
