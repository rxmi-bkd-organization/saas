import { create } from "zustand";

import type { User } from "@/features/users/models/user";
import { fetchCurrentUser } from "@/features/users/users-api";
import { ApiError } from "@/shared/api/errors/api-error";
import { deleteAccessToken, readAccessToken, saveAccessToken } from "@/shared/storage/token-storage";

import { login as login_ } from "./auth-api";

type AuthState = {
  /** True until the startup check of the stored Access Token has finished. */
  isAuthenticated: boolean;
  user: User | null;
  /** Checks the stored Access Token at startup. */
  restore: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()((set) => {
  async function logout() {
    const loggedOut: Partial<AuthState> = { user: null, isAuthenticated: false };
    set(loggedOut);
    await deleteAccessToken();
  }

  async function restore() {
    const storedToken = await readAccessToken();

    if (!storedToken) {
      const noSession: Partial<AuthState> = { isAuthenticated: false };
      set(noSession);
      return;
    }

    try {
      const response = await fetchCurrentUser();
      const session: Partial<AuthState> = { user: response.data, isAuthenticated: true };
      set(session);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        await logout();
        return;
      }
      // Keep the stored token: the server may simply be unreachable.
      const unverified: Partial<AuthState> = { isAuthenticated: false };
      set(unverified);
    }
  }

  async function login(email: string, password: string) {
    const loginResponse = await login_(email, password);
    await saveAccessToken(loginResponse.data.accessToken);
    try {
      const userResponse = await fetchCurrentUser();
      const session: Partial<AuthState> = { user: userResponse.data, isAuthenticated: true };
      set(session);
    } catch (error) {
      await deleteAccessToken();
      throw error;
    }
  }

  const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    restore,
    login,
    logout,
  };

  return initialState;
});
