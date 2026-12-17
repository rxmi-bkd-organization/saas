import { create } from "zustand";

import type { User } from "@/features/users/models/user";
import { fetchCurrentUser } from "@/features/users/users-api";
import { ApiError } from "@/shared/api/errors/api-error";
import { deleteAccessToken, readAccessToken, saveAccessToken } from "@/shared/storage/token-storage";

import { signIn as signIn_ } from "./auth-api";

type AuthState = {
  /** True until the startup check of the stored Access Token has finished. */
  isAuthenticated: boolean;
  user: User | null;
  /** Checks the stored Access Token at startup. */
  restore: () => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

export const useAuthStore = create<AuthState>()((set) => {
  function setSession(user: User) {
    const session: Partial<AuthState> = { user, isAuthenticated: true };
    set(session);
  }

  function clearSession() {
    const noSession: Partial<AuthState> = { user: null, isAuthenticated: false };
    set(noSession);
  }

  async function signOut() {
    clearSession();
    await deleteAccessToken();
  }

  async function restore() {
    const storedToken = await readAccessToken();

    if (!storedToken) {
      clearSession();
      return;
    }

    try {
      const response = await fetchCurrentUser();
      setSession(response.data);
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) {
        await signOut();
        return;
      }
      // Keep the stored token: the server may simply be unreachable.
      clearSession();
    }
  }

  async function signIn(email: string, password: string) {
    const signInResponse = await signIn_(email, password);
    await saveAccessToken(signInResponse.data.accessToken);
    try {
      const userResponse = await fetchCurrentUser();
      setSession(userResponse.data);
    } catch (error) {
      await deleteAccessToken();
      throw error;
    }
  }

  const initialState: AuthState = {
    isAuthenticated: false,
    user: null,
    restore,
    signIn,
    signOut,
  };

  return initialState;
});
