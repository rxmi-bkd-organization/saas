import type { en } from "./en";

export const fr: typeof en = {
  auth: {
    login: {
      title: "Connexion",
      email: "E-mail",
      password: "Mot de passe",
      submit: "Se connecter",
      error: "Échec de la connexion. Veuillez réessayer.",
    },
  },
  profile: {
    title: "Profil",
    email: "E-mail : {{email}}",
    role: "Rôle : {{role}}",
    memberSince: "Membre depuis : {{date}}",
    logOut: "Se déconnecter",
  },
};
