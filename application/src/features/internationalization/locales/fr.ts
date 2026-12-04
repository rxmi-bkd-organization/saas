import type { en } from "./en";

export const fr: typeof en = {
  auth: {
    login: {
      title: "Connexion",
      email: "E-mail",
      password: "Mot de passe",
      submit: "Se connecter",
      errors: {
        invalidCredentials: "E-mail ou mot de passe incorrect.",
        accountDisabled: "Ce compte est désactivé.",
        tooManyAttempts: "Trop de tentatives. Veuillez patienter un instant et réessayer.",
        network: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
        generic: "Une erreur est survenue. Veuillez réessayer.",
      },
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
