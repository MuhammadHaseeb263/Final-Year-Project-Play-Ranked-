# PlayRanked Mobile (Expo)

React Native app for Epic 1 (User Accounts): 16 screens from Splash to Edit Profile,
built in JavaScript on **Expo SDK 58**.

## Run it

Requirements: Node.js 20 or newer, and the **Expo Go** app on your phone (Play Store / App Store).

```bash
cd mobile
npm run setup          # npm install + aligns native package versions with Expo SDK 58
cp .env.example .env   # Windows: copy .env.example .env
npm start              # scan the QR code with Expo Go (Android) or the Camera app (iPhone)
```

Other commands: `npm run android`, `npm run ios`, `npm run web`, `npm test`, `npm run lint`, `npm run format`.

> If Expo Go says the project uses an unsupported SDK, update Expo Go from the store, then run `npm run setup` again.

## Demo mode (no backend needed)

With `EXPO_PUBLIC_USE_MOCK_API=true` (the default) the app uses a built-in mock API with the same
responses and error codes as the real backend, so every flow works offline:

| What | Value |
|---|---|
| Demo account | `ali.raza@gmail.com` / `Playranked@1` |
| OTP code for password reset | `123456` |
| Google sign-in | Leave the Google client IDs empty: a simulated Google account chooser appears |

Accounts you create in demo mode last until the app reloads.
Set `EXPO_PUBLIC_USE_MOCK_API=false` to talk to the real backend at `EXPO_PUBLIC_API_URL`.
On a physical phone use your computer's LAN IP (for example `http://192.168.1.10:5000/api/v1`), not `localhost`.

### Real Google sign-in

Create OAuth client IDs in Google Cloud Console (Web, Android, iOS), put them in `.env`, and restart
`npm start`. The real flow uses `expo-auth-session`; the backend verifies the ID token.

## Project structure

```
src/
├── components/       Shared UI: ui/ (Button, TextField, OtpInput, BottomSheet...), brand/, layout/Screen
├── config/env.js     All environment values in one place
├── constants/        Roles, sports, profile options
├── context/          AuthContext (session), ToastContext
├── features/
│   ├── auth/         S01-S09: splash, onboarding, welcome, role, sign up, login, password recovery
│   ├── profile/      S10-S12 setup, S45 My Profile, S46 Edit Profile (+ hooks, components, mapper)
│   └── home/         S13 Home and placeholders for later epics
├── hooks/            useForm, useCountdown, useImagePicker, useMinimumDelay
├── navigation/       Root, Auth, ProfileSetup and Player tab navigators
├── services/         api/ (axios client, JWT refresh), mock/ (demo API), storage/
├── theme/            "Night Arena" design tokens: colours, typography, spacing
└── utils/            Pure helpers (validation, password policy, formatting) + unit tests
```

Rules the code follows:

- **Feature folders.** Each feature owns its screens, components and hooks; shared pieces live in `src/components`.
- **Design tokens only.** Screens never hard-code colours, fonts or sizes; they import from `src/theme`.
- **Screens stay thin.** Validation, formatting and API mapping live in pure functions that are unit-tested.
- **One API surface.** Screens call `authService` / `userService`; switching mock and real backend is one env flag.
- **Errors are normalised.** Every failed request becomes an `ApiError` with a `code` and per-field messages that `useForm` shows under the right input.

## Screen map

| ID | Screen | Story |
|---|---|---|
| S01 | Splash | - |
| S02 | Onboarding (3 slides) | - |
| S03 | Welcome | US-01, US-02 |
| S04 | Role selection | US-01 |
| S05 | Sign up | US-01 |
| S06 | Login | US-03 |
| S07 | Forgot password (OTP or link) | US-04 |
| S08 | Verify OTP | US-04 |
| S09 | Reset password | US-04 |
| S10-S12 | Profile setup: basics, sports and skill, availability and location | US-05 |
| S13 | Home (Epic 1 version) | - |
| S45 | My profile | US-05 |
| S46 | Edit profile | US-05 |

Screenshots are in [docs/screenshots](docs/screenshots).

## Tests

```bash
npm test
```

85 tests: the password policy, all form validators (including AC-05 "Only JPG or PNG allowed"),
the mock API (register, login, Google, password recovery, profile), login lockout and token expiry
(SCRUM-27), 18 registration tests (SCRUM-26) and the profile helpers. `test-support/setup.cjs` stubs
native modules so plain Node can run them. GitHub Actions runs `npm test` on every pull request.

The API contract shared with the backend is in [`../docs/api/openapi.yaml`](../docs/api/openapi.yaml).
