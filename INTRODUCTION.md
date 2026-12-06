# WorkSuite Office: introduction

This app follows the **WorkSuite global introduction**:
https://github.com/Livezen-Technologies/Worksuite-UI/blob/main/INTRODUCTION.md
(UI kit, theme, layout, billing card, components, one OneAuth login, launcher from Cloud Admin, Store + Finance
payments, language, accessibility, versioning, test gate, dev server).
Read it first. This file only adds what is specific to this app.

- **What it is:** the WorkSuite desktop office suite for Windows, Linux and macOS (documents, spreadsheets,
  presentations, PDF, diagrams), based on Euro-Office / ONLYOFFICE Desktop Editors (AGPL v3). Used by customers.
  This repository builds the installers from pinned submodules; native code is in `desktop-apps`
  (Livezen-Technologies/worksuite-office-desktop-apps).
- **Stack:** Qt/C++ and Cocoa windows, an embedded Chromium start page (`desktop-apps/common/loginpage`), the
  Euro-Office editors (`web-apps`, `sdkjs`) patched at build time by `build/`. No WorkSuite UI frame: see the
  start-page exception below.
- **WorkSuite UI version:** none, owner exception (nothing in this repository uses the kit)
- **Area badge:** Console   **Settings page:** the start page's Settings   **Billing card source:** none (no plan or
  subscription API)
- **Sign-in:** OneAuth only, in the system browser through WorkSuite Desktop or the WorkSuite OS credentials broker
  (public desktop client with PKCE, refresh token in the OS keychain); no password form of its own
  (`docs/worksuite-integration.md` § B). Customer client `TBD (inventory)`, staff/admin client: none (no admin area);
  emergency admin path: none
- **Launcher:** managed in Cloud Admin; this app only displays it. (Office has no web frame and shows no launcher; other
  apps list it when Cloud Admin's launcher apps include it.)
- **Plans and payments:** Store module `TBD (inventory)`, Finance product `TBD (inventory)`, events: none
- **Version / changelog / roadmap:** `VERSION.txt` (set with `build/set-version.sh`, which `wsrel bump` runs),
  `CHANGELOG.md` (the office style: `## <version>`, `### New features` / `Improvements` / `Fixes`),
  `build/release-notes/<version>.md`, `roadmap.yaml` → `docs/roadmap.md`, `releases/<version>.json`
- **Test gate:** `node tools/wsrel/wsrel.mjs gate --where local` (checks: unit, integration, e2e, build, lint, typecheck, standards,
  deps_audit, secret_scan). e2e fails: there is no web UI here to test (start page: owner exception).
- **Run locally:** see `build/README.md` (Docker bake on Linux, `build/windows/build.ps1` on Windows)
- **Dev copy:** none (desktop installers, no server); dev update channel `TBD (inventory)`
- **Deploy:** from `main`, through the Build and Publish workflows, after a passed gate
- **App-specific rules:** **owner-approved exception to the global UI-kit rule §1 (owner, 2026-12-06):** the start page
  (`desktop-apps/common/loginpage`) does not get the WorkSuite UI frame; `docs/worksuite-integration.md` § A keeps its
  rule not to use WorkSuite UI's elements or bundle there. Versions follow `CLAUDE.md` (patch on the same upstream base; a new upstream base takes that
  release's version), so releases here are patch bumps, not minor ones.
