import type { Role } from "./role";

export type User = {
  id: string;
  email: string;
  role: Role;
  createdAt: string;
  enabled: boolean;
};
