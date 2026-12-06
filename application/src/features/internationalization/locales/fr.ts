import type { en } from "./en";

export const fr: typeof en = {
  auth: {
    login: {
      title: "Connexion",
      email: "E-mail",
      password: "Mot de passe",
      submit: "Se connecter",
      error: "Échec de la connexion. Veuillez réessayer.",
      forgotPassword: "Mot de passe oublié ?",
    },
    forgotPassword: {
      title: "Mot de passe oublié",
      email: "E-mail",
      submit: "Envoyer le lien de réinitialisation",
      backToLogin: "Retour à la connexion",
      success:
        "Nous avons envoyé un lien à {{email}}. Ouvrez-le dans votre navigateur pour choisir un nouveau mot de passe.",
      error: "Une erreur est survenue. Veuillez réessayer.",
    },
  },
  profile: {
    title: "Profil",
    email: "E-mail : {{email}}",
    role: "Rôle : {{role}}",
    memberSince: "Membre depuis : {{date}}",
    logout: "Se déconnecter",
  },
};
