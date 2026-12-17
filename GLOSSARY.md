# SaaS

A SaaS platform where Users authenticate from a web frontend or a mobile application.

## Language

**User**:
A person with an account on the platform, holding a Role.
_Avoid_: Account, member

**Web Client**:
The browser frontend, which keeps a User logged in through a Session.
_Avoid_: Frontend app, website

**Mobile Client**:
The Expo application, which keeps a User logged in by presenting an Access Token on each request.
_Avoid_: Mobile app, native app

**Session**:
The server-side sign-in state of a User on the Web Client.
_Avoid_: Cookie

**Sign In**:
The act of a User presenting an email and password to be recognised by the platform. On the Mobile Client it returns an Access Token; on the Web Client it starts a Session. Signing up creates the account, signing out ends the Session or discards the Access Token.
_Avoid_: Log in, login, authenticate, connect

**Access Token**:
The short-lived credential issued to a Mobile Client at Sign In to prove which User is calling and with which Role. When it expires, the User signs in again.
_Avoid_: JWT, bearer, auth token

**Password Reset**:
The flow where a User who cannot sign in asks for an email link and sets a new password on the Web Client. The Mobile Client only requests the email.
_Avoid_: Forgot password flow

**Topic**:
A theme of the history of Islam a User can learn about, such as Al-Andalus.
_Avoid_: Subject, category

**Interest**:
A Topic the User picked during onboarding as one they want to learn about.
_Avoid_: Preference

**Gender**:
Whether the User is a man or a woman, picked during onboarding so the app addresses them the right way.
_Avoid_: Sex

**Age Range**:
The bracket of years the User's age falls into, picked during onboarding so the app can tailor what it offers them. The app never asks for an exact age.
_Avoid_: Age, age group, bracket

**Knowledge Level**:
How well the User says they already know the history of Islam, picked during onboarding: Beginner, Intermediate or Advanced.
_Avoid_: Level, skill, expertise

**Daily Goal**:
The number of minutes a day the User wants to spend learning, picked during onboarding: 5, 10, 15 or 20. The User can change it any time.
_Avoid_: Target, objective, streak

**Reminder**:
The moment of the day the User wants a daily notification to come back and learn, picked during onboarding: morning, lunchtime or evening. The User can also choose to get none.
_Avoid_: Notification, alarm, schedule
