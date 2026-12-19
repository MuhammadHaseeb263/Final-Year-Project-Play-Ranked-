# PlayRanked: Epic 1 (User Accounts)

PlayRanked is a sports matchmaking and ranking platform for Lahore (FYP, Group F26SE049, UCP).
This repository holds the working module for **EP-01 User Accounts**:

| Story | What it covers | Acceptance |
|---|---|---|
| US-01 | Register with email and password | AC-01 |
| US-02 | Sign in with Google (first time creates the account) | AC-02 |
| US-03 | Log in with email and password | AC-03 |
| US-04 | Recover a password by OTP code or reset link | AC-04 |
| US-05 | Set up and edit the profile, picture and favourite sports | AC-05 |

![Epic 1 screens](mobile/docs/epic1-overview.png)

## Repository layout

```
playranked-epic1/
├── mobile/     React Native app (Expo, JavaScript)   ← phase 1, done
├── backend/    Node.js + Express REST API             ← phase 2
└── (database)  MongoDB models, indexes and seed data  ← phase 3, inside backend/
```

Each part has its own README with setup steps. Start with [mobile/README.md](mobile/README.md).

## Branching model

The repo uses a simple Git Flow:

| Branch | Purpose |
|---|---|
| `main` | Stable, demo-ready code only. Every merge here is tagged (`v0.1.0-frontend`, ...). |
| `develop` | Integration branch. Feature branches start here and merge back here. |
| `feature/<story>-<short-name>` | One branch per user story or technical task, e.g. `feature/US-03-login`. |
| `fix/<short-name>` | Bug fixes, branched from `develop`. |

Workflow for new work:

```bash
git checkout develop && git pull
git checkout -b feature/US-06-something
# ...commit in small steps...
git push -u origin feature/US-06-something
# open a Pull Request into develop, review, then merge (no fast-forward)
```

When `develop` is stable, it is merged into `main` and tagged.

Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/):
`feat(auth): add OTP verification screen`, `fix(profile): keep saved values on invalid upload`, `test(utils): ...`, `docs: ...`, `chore: ...`.

## Pushing to GitHub

```bash
git remote add origin https://github.com/<your-account>/playranked.git
git push -u origin main
git push origin develop
git push origin --all     # all feature branches
git push origin --tags
```
