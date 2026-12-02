import axios, { type InternalAxiosRequestConfig } from "axios";

import { API_BASE_URL } from "../config";
import { readAccessToken } from "../storage/token-storage";
import { ApiError } from "./errors/api-error";
import { NetworkError } from "./errors/network-error";

export const backend = axios.create({
  baseURL: API_BASE_URL,
  headers: { Accept: "application/json" },
});

async function attachAccessToken(config: InternalAxiosRequestConfig): Promise<InternalAxiosRequestConfig> {
  const accessToken = await readAccessToken();

  if (accessToken !== null) {
    config.headers.set("Authorization", `Bearer ${accessToken}`);
  }

  return config;
}

function mapError(error: unknown): never {
  if (!axios.isAxiosError(error) || error.response === undefined) {
    throw new NetworkError();
  }

  throw new ApiError(error.response.status);
}

backend.interceptors.request.use(attachAccessToken);
backend.interceptors.response.use((response) => response, mapError);
