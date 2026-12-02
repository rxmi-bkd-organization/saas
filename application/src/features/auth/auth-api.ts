import type { AxiosResponse } from "axios";

import { backend } from "@/shared/api/backend";

import type { AccessToken } from "./models/access-token";
import type { Credentials } from "./models/credentials";

export function login(email: string, password: string): Promise<AxiosResponse<AccessToken>> {
  const credentials: Credentials = { email, password };
  return backend.post<AccessToken>("/api/v1/public/mobile/security/login", credentials);
}
