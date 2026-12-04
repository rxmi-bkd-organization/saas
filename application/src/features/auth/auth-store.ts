import { create } from "zustand";

import type { User } from "@/features/users/models/user";
import { fetchCurrentUser } from "@/features/users/users-api";
import { ApiError } from "@/shared/api/errors/api-error";
import { deleteAccessToken, readAccessToken, saveAccessToken } from "@/shared/storage/token-storage";

import { login } from "./auth-api";

type AuthState = {
  /** True until the startup check of the stored Access Token has finished. */
  isLoading: boolean;
  isAuthenticated: boolean;
  user: User | null;
  /** Checks the stored Access Token at startup. */
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()((set) => {
  async function signOut() {
    const signedOut: Partial<AuthState> = { user: null, isAuthenticated: false };
    set(signedOut);
    await deleteAccessToken();
  }

  async function restore() {
    const storedToken = await readAccessToken();

    if (!storedToken) {
      const noSession: Partial<AuthState> = { isLoading: false, isAuthenticated: false };
      set(noSession);
      return;
    }

    try {
      const response = await fetchCurrentUser();
      const session: Partial<AuthState> = { user: response.data, isLoading: false, isAuthenticated: true };
      set(session);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        await signOut();
        return;
      }
      // Keep the stored token: the server may simply be unreachable.
      const unverified: Partial<AuthState> = { isLoading: false, isAuthenticated: false };
      set(unverified);
    }
  }

  async function signIn(email: string, password: string) {
    const loginResponse = await login(email, password);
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
    isLoading: true,
    isAuthenticated: false,
    user: null,
    restore,
    signIn,
    signOut,
  };

  return initialState;
});
