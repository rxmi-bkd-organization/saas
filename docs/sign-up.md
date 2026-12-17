# Sign up

## Routes

| Client        | Route                             | Notes                                          |
| ------------- | --------------------------------- | ---------------------------------------------- |
| Web Client    | `POST /api/v1/public/users`        | Behind CSRF.                                   |
| Mobile Client | `POST /api/v1/public/mobile/users` | The Mobile Client cannot pass CSRF, so it has its own route. |

Both routes serve the same handler (`createUser`) with the same body (email and password), and share the same rate limit: 5 sign ups per hour per IP.

## Users are enabled on creation

A new User is enabled right away: no activation email is sent, so they can sign in as soon as they have signed up. `createUser` still publishes the user created event, but the security listener does nothing with it.

This is a deliberate, temporary choice: email verification may be enabled again later. That is why the activation flow is kept in the code (`/enable-user`, `/send-activation-email`, `JWT_ACTIVATION_TOKEN_SECRET`, which is still required in `.env.production`) instead of being removed.

Nothing creates a disabled User any more. A disabled User can only come from the database, and the tests create one by disabling an enabled User.

To turn email verification back on, create the User disabled again and make the security listener send the activation email on the user created event, as it did before.

Consequences:

- There is no email verification: anyone can create an enabled account with any email address, within the sign up rate limit.
- The Web Client sign up still goes to its enable account page, which waits for an activation link that is never sent. The account is already enabled, so signing in works.

## Mobile onboarding

The onboarding ends on the commitment screen. Its "I commit" button signs the User up, signs them in and clears the password from the onboarding store. If the sign up succeeded but the sign in failed, a retry only signs in, so it does not hit the "email already used" (409) error.
