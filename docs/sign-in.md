# Sign in

The Mobile Client's sign in screen is `application/src/features/auth/screens/sign-in-screen.tsx`, served at `/sign-in`. The Welcome screen links to it ("Already have an account? Sign in"). It follows the `sign-in` mockup: a cream page with a card holding the email and password fields, drawn with `TextInput` on its `light` surface and a `ForestButton`.

## Route

`POST /api/v1/public/mobile/security/login`, called by `signIn` in `features/auth/auth-api.ts`. The route keeps the backend's name; the Mobile Client calls the action "sign in" everywhere else.

## Validation

Checked on the client with zod, as on the onboarding sign up screen:

- The email must be a valid address.
- The password must not be empty. It has no minimum length, because that rule belongs to sign up.

The "Sign in" button is disabled until both are valid and while the request runs. A field's error shows once it has been touched.

## Errors

| Failure       | Message                                          |
| ------------- | ------------------------------------------------ |
| 401           | "Incorrect email or password."                   |
| Network error | "Can't reach the server. Check your connection." |
| Anything else | "Something went wrong. Try again."               |

The 401 message never says which of the two is wrong. A disabled User or a rate limited request (429) falls under "anything else". The fields keep their values after a failure.

## After signing in

The screen does not navigate. `signIn` in the auth store saves the Access Token and loads the User, which sets `isAuthenticated`, and the root layout then redirects to the `(app)` screens.

## Links

- "Forgot password?" goes to `/forgot-password`.
- "Create an account" does nothing for now: it is plain text styled like a link. Sign up only exists at the end of the onboarding, and no navigation to it has been settled yet.
