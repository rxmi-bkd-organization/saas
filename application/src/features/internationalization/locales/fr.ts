import type { en } from "./en";

export const fr: typeof en = {
  common: {
    back: "Retour",
  },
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
    continue: "Continuer",
    welcome: {
      welcome: "Bienvenue",
      getStarted: "Commencer",
      alreadyHaveAccount: "Vous avez déjà un compte ?",
      signIn: "Se connecter",
    },
    interests: {
      title: "Qu'est-ce qui vous intéresse dans l'histoire de l'Islam ?",
      subtitle: "Choisissez-en autant que vous voulez.",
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
      title: "Êtes-vous un homme ou une femme ?",
      subtitle: "Pour que l'on s'adresse à vous comme il faut.",
      options: {
        man: "Un homme",
        woman: "Une femme",
      },
    },
    ageRange: {
      title: "Quelle est votre tranche d'âge ?",
      subtitle: "Choisissez-en une.",
      options: {
        "15-24": "15–24",
        "25-34": "25–34",
        "35-44": "35–44",
        "45-plus": "45+",
      },
    },
    knowledgeLevel: {
      title: "Comment évaluez-vous vos connaissances sur l'histoire de l'islam ?",
      subtitle: "Choisissez-en un.",
      options: {
        beginner: { name: "Débutant", description: "Je débute" },
        intermediate: { name: "Intermédiaire", description: "Je connais les grands événements" },
        advanced: { name: "Avancé", description: "Je la connais bien" },
      },
    },
    dailyGoal: {
      title: "Combien de temps par jour ?",
      subtitle: "Vous pouvez le changer à tout moment.",
      minutesADay: "{{minutes}} minutes par jour",
      names: { 5: "Tranquille", 10: "Régulier", 15: "Sérieux", 20: "Intense" },
    },
    reminder: {
      title: "Quand dois-je vous rappeler ?",
      subtitle: "Une notification par jour, pour ne jamais manquer un jour.",
      options: {
        morning: { name: "Le matin", time: "08:00" },
        lunchtime: { name: "À midi", time: "12:30" },
        evening: { name: "Le soir", time: "20:00" },
      },
      skip: "Ne pas me rappeler",
    },
    goalMotivation: {
      title: "{{minutes}} minutes par jour, ça s'accumule",
      subtitle: "De petits pas, chaque jour : voici où ils vous mènent.",
      periods: { week: "En une semaine", month: "En un mois", year: "En un an" },
      minutes: "{{minutes}} min",
      hours: "{{hours}} h",
      hoursAndMinutes: "{{hours}} h {{minutes}} min",
    },
    onboardingSignUp: {
      title: "Créez votre compte",
      subtitle: "Pour que je vous appelle par votre prénom et que vos progrès soient sauvegardés.",
      submit: "Créer le compte",
      firstName: { label: "Prénom", placeholder: "Votre prénom", required: "Saisissez votre prénom" },
      email: { label: "E-mail", placeholder: "vous@exemple.com", invalid: "Saisissez un e-mail valide" },
      password: {
        label: "Mot de passe",
        placeholder: "Au moins 8 caractères",
        tooShort: "Utilisez au moins 8 caractères",
      },
    },
    commitment: {
      title: "Prenez un engagement",
      subtitle: "De petits pas chaque jour mènent à un grand savoir.",
      pledge: "Moi, {{firstName}}, je m'engage à apprendre {{minutes}} minutes par jour pendant {{days}} jours.",
      submit: "Je m'engage",
      errors: {
        emailAlreadyUsed: "Cet e-mail a déjà un compte.\nRevenez en arrière pour le modifier.",
        network: "Impossible de joindre le serveur. Vérifiez votre connexion et réessayez.",
        other: "Une erreur est survenue. Réessayez.",
      },
    },
  },
  profile: {
    title: "Écran de profil",
    email: "E-mail : {{email}}",
    logout: "Se déconnecter",
  },
};
