# Mockups

`mockups/` is an Angular project (Tailwind CSS v4) for designing Mobile Client screens before building them in `application/`. It is only used for design: it has no tests and no accessibility requirements, and no workflow builds or deploys it.

## Run

```sh
cd mockups
npm install
npm start
```

Open `http://localhost:4200`: it redirects to `/onboarding`.

## Format

```sh
npm run format        # rewrite src/ with Prettier
npm run format:check  # fail if src/ is not formatted
```

## iPhone frame

`<app-iphone-frame>` (`src/app/iphone-frame/`) draws an iPhone 17 Pro in portrait: 402×874 CSS px for the screen, with a body, Dynamic Island, status bar (`9:41`, signal, Wi-Fi, battery) and home indicator. The status bar pieces and the Dynamic Island are their own components in subfolders: `clock`, `cellular-signal`, `wifi`, `battery` and `dynamic-island`. Put the screen's content inside the tag:

```html
<app-iphone-frame>
  <div class="pt-[62px] pb-[34px]">…</div>
</app-iphone-frame>
```

The content sits under the status bar and the home indicator: pad it by 62px at the top and 34px at the bottom to keep it clear. The screen has a white background, is clipped to the rounded corners, and scrolls, with no visible scrollbar, when the content is taller than 874px.

The status bar and the home indicator are black by default. Over a dark screen top, set `statusBar="light"` to draw the status bar in white; over a dark screen bottom, set `homeIndicator="light"` to draw the home indicator in white.

## Palette

`src/styles.css` defines the palette as Tailwind theme colors, so use them as `bg-cream-100`, `text-forest-700`, and so on:

- `cream-50` to `cream-300`: warm backgrounds, input fills and borders
- `forest-500` to `forest-900`: deep green for headers, primary buttons and links
- `gold-200` to `gold-600`: soft gold accents and secondary links
- `ink`, `ink-muted`: body text and secondary text

`font-serif` is the serif used for screen titles. `animate-halo` is a ring that swells and fades, used around the current step on `home`.

## Screens

The screens are split into two galleries, each its own lazy-loaded route in `src/app/app.routes.ts`:

- `/onboarding` (`src/app/galleries/onboarding/`): the onboarding screens, in the order they show: `welcome`, `interests`, `gender`, `age-range`, `social-proof-reviews`, `knowledge-level`, `first-topic`, `daily-goal`, `reminder`, `goal-motivation`, `first-name`, `social-proof-results`, `plan-ready` and `commitment`
- `/application` (`src/app/galleries/application/`): every other screen listed below

`src/app/app.html` has a switch fixed at the top left of the window, with an "Onboarding" and an "Application" tab, to switch between them; the selected tab is filled in deep green. It floats over the page, with no header bar behind it. At the top right, also fixed, `src/app/app-icons/` shows the app's home screen icons: the gold tasbih on the deep green gradient, in a rounded square for iOS and a circle (the adaptive icon's mask) for Android. Any other path redirects to `/onboarding`. A gallery shows each of its screens in its own iPhone frame with a caption, three per row, in order from left to right. The page scrolls sideways when the window is narrower than three frames. Add a new screen to the gallery it belongs to. Screens are components in `src/app/screens/`:

- `welcome`: the first onboarding screen, on the same deep green gradient as `splash`: the logo on a large faint rosette in a soft gold glow, "Welcome" in the serif and a tagline, then, pinned to the bottom, a gold "Get started" button styled like the step medallions and an "Already have an account? Sign in" link
- Every other onboarding screen is drawn on `onboarding-page` (see below): the deep green gradient, a back button, a question in the serif with an optional line under it, and a gold "Continue" button pinned to the bottom. Answers are cream rows (`choice-row`) with an empty round gold box on the right, none picked. Their labels and values are constants in each screen's `.ts`:
  - `interests`: "What interests you in the history of Islam?", "Pick as many as you like.", one row per topic
  - `gender`: "Are you a man or a woman?", "So we can speak to you the right way.", two cream tiles side by side, "A man" and "A woman", each with a gold medallion holding a figure (the woman's in a headscarf)
  - `age-range`: "What's your age range?", one row per range (15–25, 25–35, 35–45, 45+)
  - `social-proof-reviews`: "You're in good company" with how many learners use the app, a card with the average rating and five gold stars, and two learners' reviews in cream cards
  - `knowledge-level`: "How would you rate your knowledge of the history of Islam?", one row per level (Beginner, Intermediate, Advanced) with a line saying what it means and gold bars filled by level
  - `first-topic`: "What would you like to explore first?", one row per topic picked on `interests`
  - `daily-goal`: "How much time a day?", one row per goal (5, 10, 15, 20 minutes), the minutes in a small gold medallion and the goal's name (Casual to Intense) under it
  - `reminder`: "When should I remind you?", one row per moment of the day (morning, lunchtime, evening) with a sun or moon icon and its time, and a "Don't remind me" link
  - `goal-motivation`: "10 minutes a day adds up", following the daily goal: an hourglass on a gold medallion and a cream card with the time spent and steps done in a week, a month and a year
  - `first-name`: the sign up of the onboarding: "Create your account", "So I can call you by your name and save your progress.", then first name, email and password fields, all empty, and a "Create account" button
  - `social-proof-results`: "Learners like you keep going": a cream card with the share of learners with a daily goal still learning a month later, bars comparing it with learners without one, and a learner's review
  - `plan-ready`: "Your plan is ready, Alex!", with the first name: a check on a gold medallion and a cream card summing up the answers (level, first topic, daily goal, reminder)
  - `commitment`: "Make a commitment": a cream card with the pledge ("I, Alex, commit to learning 10 minutes a day for the next 7 days.") and a large gold medallion with a fingerprint to tap and hold, with no "Continue" button
- `splash`: logo on deep green, shown while the app starts
- `sign-in`: email and password, a "Forgot password?" link and a link to Sign up
- `sign-up`: name, email, password with a strength meter, password confirmation and terms
- `forgot-password`: requests the Password Reset email, with a link back to Sign in
- "Forgot password, check your email": `forgot-password` once the email is sent (`[sent]="true"`): an envelope badge, "Check your email" with the address the link went to and a link back to Sign in
- `home`: a learning path in the style of a language-learning app, on the same deep green gradient as `splash`: a stats bar (streak, gold, lives) at the top, then units, each a banner with its title, centered, followed by steps that wind left and right. Steps are round buttons drawn as gold medallions once reached: a gold gradient lit from above, a thin gold ring around it, a soft drop shadow and a dark green icon. Done steps are a deeper gold with a check; the current step is larger, brighter and glows, with a play icon and a pulsing halo. Locked steps are solid dark green with a faint cream border and a dim padlock. Their classes per state are in `home.ts`. Every unit has a gold banner styled like the step medallions: a gold gradient lit from above, a thin gold ring around it and a soft drop shadow. A faint, uncolored dotted line links the steps, and a faint gold ornament sits beside each unit on the side the path does not bend towards. Steps and their offsets are data in `home.ts`; the rows and the line are laid out from them. Only the path scrolls, between the stats bar and the tab bar, which stay still with the background; steps fade out as they reach the stats bar. Each step has a title and a hook (one catchy line), also in `home.ts`; they show in the modal of "The Home screen when a button has been pressed"
- "The Home screen when a button has been pressed": `home` as it looks once a step is pressed, here the current one (`openStepId="1-4"`): the screen dimmed behind a cream card framed by a thin gold ring, with a close cross, the step's title and hook, and a gold "Start" button ("Review" on a done step)
- "The Home screen when a locked step has been pressed": the same modal on a locked step (`openStepId="1-5"`): a dark green padlock above the title and hook, a line saying to finish the steps before it to unlock it, and a greyed-out "Locked" button in place of "Start"
- `step`: what shows once "Start" is pressed, on the same deep green gradient as `home`: a cream card at the top, framed by a thin gold ring, with a cross at the top left to quit the step and go back to `home`, the step's title and a gold progress bar with the question count beside it (`2 / 5`); below it, a second card in the same style. The gallery shows it three times: "Step with text" (`content="text"`), where the card holds placeholder lorem ipsum text and a gold "Continue" button, styled like the step medallions, sits at the bottom to go on to the next step; "Step with a question" (`content="question"`), where it holds a multiple choice question: the question in the serif, then four choices, one per row, each a white rounded button with its letter (A to D) in a small gold badge, none picked; and "Step with chronology" (`content="chronology"`), drawn the same way but with four moments to put in order, numbered 1 to 4 instead of lettered, not yet sorted. "Step with the lesson" (`content="lesson"`) is how every step ends: the progress bar is full (`5 / 5`) and the card holds the step's lesson: a gold medallion with a lamp, a "Lesson" label, the lesson's title in the serif, a small gold divider and the moral, with a gold "Finish" button at the bottom to go back to `home`. Both "Step with a question" and "Step with chronology" also show once checked, as their own screens: ", success" (`result="success"`), where the right rows turn green with a check, and ", failure" (`result="failure"`), where the wrong rows turn red with a cross and the right ones green (on the question, the wrong pick in red and the right answer in green; on the chronology, the User's order with each moment green in its right place and red elsewhere). Under the card, a cream sheet pinned to the bottom says "Well done!" with a green check, or "Not quite" with a red cross, and has a gold "Continue" button. "Step when the cross has been pressed" (`[quitting]="true"`, here on "Step with text") shows the quit modal: the screen dimmed behind a cream card framed by a thin gold ring, with a red warning sign, "Quit this step?", a warning that the step's progress will be lost, a gold "Keep going" button and a red "Quit" link back to `home`. The title, count, question, chronology, lesson, their items, right answers and the wrong attempts drawn on failure are constants in `step.ts`
- `step-complete`: what shows once "Finish" is pressed on the lesson, on the same deep green gradient as `step`: a gold medallion with a trophy, "Step complete!" and the step's title, three cream tiles framed by a thin gold ring with what the step earned (gold, right answers, streak), and a gold "Continue" button back to `home`. The title and the tiles are constants in `step-complete.ts`
- `out-of-lives`: what shows when a wrong answer takes the User's last life during a step, on the same deep green gradient: a broken heart on a red medallion, "Out of lives" with a warning that the step's progress is lost, every life drawn as an empty heart, a cream card with the time until the next life comes back, and a gold "Back to home" button. The number of lives and the time left are constants in `out-of-lives.ts`
- `profile`: the User's avatar, name and email, an "App language" row showing the picked language, which opens `language`, a "Change password" row, a "Contact support" link, Terms of Service and Privacy Policy links, a "Sign out" button and a "Delete account" link, with the tab bar at the bottom; only the content scrolls, between the status bar and the tab bar, which stays still; the content fades out as it reaches the status bar, so it never scrolls into the safe area
- `language`: opened from Profile: every language in one card, each in its own name with its English name under it, the picked one marked with a check
- `change-password`: asks for the current password, then a new password with a strength meter and its confirmation, with an "Update password" button and a "Reset your password" link for a forgotten current password
- "Change password, success": `change-password` once "Update password" is pressed (`[updated]="true"`): a check badge, "Password updated", a message that the new password is set and a "Back to profile" button
- `delete-account`: confirms account deletion: says what gets deleted, asks for the password, with a "Delete my account" button and a "Cancel" link back to Profile

The screens are static: their links and buttons go nowhere. `<app-forgot-password>` takes `sent` to draw it once the reset email is sent. `<app-change-password>` takes `updated` to draw it once the password is updated. `<app-home>` takes `openStepId` (`<unit>-<step>`, both from 1) to draw it with that step's modal open; `<app-step>` takes `content` (`text`, `question`, `chronology` or `lesson`) to pick what its second card holds, and `result` (`pending`, the default, `success` or `failure`) to draw a question or chronology once checked, and `quitting` to draw it with the quit modal open. Shared pieces live in `src/app/ui/`: `onboarding-page` (layout of an onboarding question screen: set `title`, optional `subtitle` and `action`, the gold button's label, `Continue` by default, empty for none; project the answers into it), `choice-row` (cream answer row with an empty round gold box; project its label, an optional second line and an optional `[leading]` icon), `tasbih` (prayer beads drawn in `currentColor`, used by `logo` and the app icons), `logo` (gold tasbih in a soft ring; set `surface="light"` on cream backgrounds), `text-field` (labeled input with optional `[leading]` icon and `[trailing]` action; set `surface="dark"` on deep green to draw the label in cream) `ornament` (gold line-art rosette used as a background decoration) and `tab-bar` (bottom bar with Home and Profile tabs; set `active` to the selected tab, and put it last in a full-height flex column, with `shrink-0`, under the scrolling content, so it stays still while the content scrolls: it already pads for the home indicator).
