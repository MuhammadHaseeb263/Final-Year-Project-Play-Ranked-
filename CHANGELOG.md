# Changelog

## v2.0 – Epic 1 re-engineered (Sprint 4)
Refactoring (behaviour unchanged – the same tests pass before and after):
- **SCRUM-38** Authentication: `normalizeEmail()`, `EmailField` component, `fieldError()` / `isUsernameTaken()` in the mock API, named delay constants.
- **SCRUM-39** Profile management: defaults table for `toFormValues()` (complexity 11 → 1), shared `persistProfile()`, `useUnsavedChangesGuard()` hook, `toggleInList()`, `SEARCH_RADIUS` / `USERNAME_STATUS` constants.
- **SCRUM-40** Demo mode: `config/demo.js` and `DemoHint`; screens no longer import the mock API.

New in v2.0:
- **SCRUM-27** Login locked for 15 minutes after 5 failed attempts; access tokens expire after 60 minutes and renew once.
- **SCRUM-26** 18 registration tests, tests on every pull request (GitHub Actions), OpenAPI contract in `docs/api/openapi.yaml`.

Fixed earlier in v1.0: **SCRUM-36** Edit Profile could erase the saved date of birth.

## v1.0 – Epic 1 mobile app (frontend, demo mode)
16 screens for US-01 to US-05 (register, Google sign-in, login, password recovery, profile), mock API, 36 unit tests.
