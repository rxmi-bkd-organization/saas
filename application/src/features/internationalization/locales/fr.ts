import type { en } from "./en";

export const fr: typeof en = {
  auth: {
    login: {
      title: "Écran de connexion",
      submit: "Se connecter",
      forgotPassword: "Mot de passe oublié",
    },
    forgotPassword: {
      title: "Écran de mot de passe oublié",
      submit: "Mot de passe oublié",
    },
  },
  onboarding: {
    welcome: {
      welcome: "Bienvenue",
      getStarted: "Commencer",
      alreadyHaveAccount: "Vous avez déjà un compte ?",
      signIn: "Se connecter",
    },
  },
  profile: {
    title: "Écran de profil",
    email: "E-mail : {{email}}",
    logout: "Se déconnecter",
  },
};
