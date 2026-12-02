import type { AxiosResponse } from "axios";

import { backend } from "@/shared/api/backend";

import type { User } from "./models/user";

export function fetchCurrentUser(): Promise<AxiosResponse<User>> {
  return backend.get<User>("/api/v1/mobile/users/me");
}
