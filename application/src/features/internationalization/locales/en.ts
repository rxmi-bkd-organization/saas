export const en = {
  common: {
    back: "Back",
  },
  auth: {
    login: {
      title: "Log in Screen",
      submit: "Log in",
      forgotPassword: "Forgot password",
    },
    forgotPassword: {
      title: "Forgot Password Screen",
      submit: "Forgot Password",
    },
  },
  onboarding: {
    continue: "Continue",
    welcome: {
      welcome: "Welcome",
      getStarted: "Get started",
      alreadyHaveAccount: "Already have an account ?",
      signIn: "Sign in",
    },
    interests: {
      title: "What interests you in the history of Islam?",
      subtitle: "Pick as many as you like.",
      topics: {
        "prophet-life": "The life of the Prophet",
        companions: "The Companions",
        caliphates: "The Caliphates",
        "golden-age": "The Golden Age of science",
        "al-andalus": "Al-Andalus",
        "ottoman-empire": "The Ottoman Empire",
      },
    },
    gender: {
      title: "Are you a man or a woman?",
      subtitle: "So we can speak to you the right way.",
      options: {
        man: "A man",
        woman: "A woman",
      },
    },
    ageRange: {
      title: "What's your age range?",
      subtitle: "Pick one.",
      options: {
        "15-24": "15–24",
        "25-34": "25–34",
        "35-44": "35–44",
        "45-plus": "45+",
      },
    },
    knowledgeLevel: {
      title: "How would you rate your knowledge of the history of Islam?",
      subtitle: "Pick one.",
      options: {
        beginner: { name: "Beginner", description: "I'm just getting started" },
        intermediate: { name: "Intermediate", description: "I know the main events" },
        advanced: { name: "Advanced", description: "I know it well" },
      },
    },
    dailyGoal: {
      title: "How much time a day?",
      subtitle: "You can change it any time.",
      minutesADay: "{{minutes}} minutes a day",
      names: { 5: "Casual", 10: "Regular", 15: "Serious", 20: "Intense" },
    },
    reminder: {
      title: "When should I remind you?",
      subtitle: "A daily notification, so you never miss a day.",
      options: {
        morning: { name: "In the morning", time: "8:00 AM" },
        lunchtime: { name: "At lunchtime", time: "12:30 PM" },
        evening: { name: "In the evening", time: "8:00 PM" },
      },
      skip: "Don't remind me",
    },
    goalMotivation: {
      title: "{{minutes}} minutes a day adds up",
      subtitle: "Small steps, every day: here's where they take you.",
      periods: { week: "In a week", month: "In a month", year: "In a year" },
      minutes: "{{minutes}} min",
      hours: "{{hours}} h",
      hoursAndMinutes: "{{hours}} h {{minutes}} min",
    },
    onboardingSignUp: {
      title: "Create your account",
      subtitle: "So I can call you by your name and save your progress.",
      submit: "Create account",
      firstName: { label: "First name", placeholder: "Your first name", required: "Enter your first name" },
      email: { label: "Email", placeholder: "you@example.com", invalid: "Enter a valid email" },
      password: { label: "Password", placeholder: "At least 8 characters", tooShort: "Use at least 8 characters" },
    },
    commitment: {
      title: "Make a commitment",
      subtitle: "Small steps every day lead to great knowledge.",
      pledge: "I, {{firstName}}, commit to learning {{minutes}} minutes a day for the next {{days}} days.",
      submit: "I commit",
      errors: {
        emailAlreadyUsed: "This email already has an account.\nGo back to change it.",
        network: "Can't reach the server. Check your connection and try again.",
        other: "Something went wrong. Try again.",
      },
    },
  },
  profile: {
    title: "Profile Screen",
    email: "E-mail: {{email}}",
    logout: "Log out",
  },
};
