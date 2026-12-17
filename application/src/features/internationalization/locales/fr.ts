import type { en } from "./en";

export const fr: typeof en = {
  common: {
    back: "Retour",
  },
  auth: {
    signIn: {
      title: "Bon retour",
      subtitle: "Connectez-vous pour continuer votre voyage",
      email: {
        label: "E-mail",
        placeholder: "vous@exemple.com",
        invalid: "Saisissez une adresse e-mail valide.",
      },
      password: {
        label: "Mot de passe",
        placeholder: "Votre mot de passe",
        required: "Saisissez votre mot de passe.",
      },
      forgotPassword: "Mot de passe oublié ?",
      submit: "Se connecter",
      newHere: "Nouveau ici ?",
      createAccount: "Créer un compte",
      errors: {
        invalidCredentials: "E-mail ou mot de passe incorrect.",
        network: "Impossible de joindre le serveur. Vérifiez votre connexion.",
        other: "Une erreur s'est produite. Réessayez.",
      },
    },
    forgotPassword: {
      title: "Écran de mot de passe oublié",
      submit: "Mot de passe oublié",
    },
  },
  onboarding: {
    continue: "Continuer",
    welcome: {
      welcome: "Bienvenue",
      getStarted: "Commencer",
      alreadyHaveAccount: "Tu as déjà un compte ?",
      signIn: "Se connecter",
    },
    interests: {
      title: "Qu'est-ce qui t'intéresse dans l'histoire de l'Islam ?",
      topics: {
        "prophet-life": "La vie du Prophète",
        companions: "Les Compagnons",
        caliphates: "Les Califats",
        "golden-age": "L'âge d'or des sciences",
        "al-andalus": "Al-Andalus",
        "ottoman-empire": "L'Empire ottoman",
      },
    },
    gender: {
      title: "Es-tu un homme ou une femme ?",
      options: {
        man: "Un homme",
        woman: "Une femme",
      },
    },
    ageRange: {
      title: "Quelle est ta tranche d'âge ?",
      options: {
        "15-24": "15–24",
        "25-34": "25–34",
        "35-44": "35–44",
        "45-plus": "45+",
      },
    },
    knowledgeLevel: {
      title: "Comment évalues-tu tes connaissances sur l'histoire de l'islam ?",
      options: {
        beginner: { name: "Débutant", description: "Je débute" },
        intermediate: { name: "Intermédiaire", description: "Je connais les grands événements" },
        advanced: { name: "Avancé", description: "Je la connais bien" },
      },
    },
    dailyGoal: {
      title: "Quel est ton objectif quotidien ?",
      minutesADay: "{{minutes}} minutes par jour",
      names: { 5: "Tranquille", 10: "Régulier", 15: "Sérieux", 20: "Intense" },
    },
    reminder: {
      title: "À quelle heure veux-tu ton rappel quotidien ?",
      options: {
        morning: { name: "Le matin", time: "08:00" },
        lunchtime: { name: "À midi", time: "12:30" },
        evening: { name: "Le soir", time: "20:00" },
      },
      skip: "Ne pas me rappeler",
    },
    goalMotivation: {
      title: "{{minutes}} minutes par jour, ça s'accumule",
      periods: { week: "En une semaine", month: "En un mois", year: "En un an" },
      minutes: "{{minutes}} min",
      hours: "{{hours}} h",
      hoursAndMinutes: "{{hours}} h {{minutes}} min",
    },
    onboardingSignUp: {
      title: "Crée ton compte",
      submit: "Créer le compte",
      firstName: { label: "Prénom", placeholder: "Ton prénom", required: "Saisis ton prénom" },
      email: { label: "E-mail", placeholder: "toi@exemple.com", invalid: "Saisis un e-mail valide" },
      password: {
        label: "Mot de passe",
        placeholder: "Au moins 8 caractères",
        tooShort: "Utilise au moins 8 caractères",
      },
    },
    commitment: {
      title: "Engage-toi",
      pledge: "Moi, {{firstName}}, je m'engage à consacrer {{minutes}} minutes par jour à mon apprentissage.",
      submit: "Je m'engage",
      errors: {
        emailAlreadyUsed: "Cet e-mail a déjà un compte.\nReviens en arrière pour le modifier.",
        network: "Impossible de joindre le serveur. Vérifie ta connexion et réessaie.",
        other: "Une erreur est survenue. Réessaie.",
      },
    },
  },
  profile: {
    title: "Écran de profil",
    email: "E-mail : {{email}}",
    signOut: "Se déconnecter",
  },
};
