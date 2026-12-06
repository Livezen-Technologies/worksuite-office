# WorkSuite integration

How WorkSuite Office fits the WorkSuite integration standard: the shared layout (WorkSuite UI 0.3.0, which replaces
`@worksuite/admin-shell`),
sign-in through WorkSuite OneAuth, APIs behind WorkSuite API Manager, and links to the other apps. This page records
what is in place and what is still missing. Native code lives in the `desktop-apps` submodule
(Livezen-Technologies/worksuite-office-desktop-apps). A change there ships through a pin bump in this repository,
with a version, changelog and release notes (see `CLAUDE.md`).

## What WorkSuite Office is made of

- **Native window and menus:** Qt/C++ on Windows and Linux (`desktop-apps/win-linux`) and Cocoa on macOS
  (`desktop-apps/macos`).
- **Start page:** HTML and JavaScript in an embedded Chromium view (`desktop-apps/common/loginpage`). It holds
  WorkSuite sign-in, the account switcher and the WorkSuite Drive section.
- **Editors:** the Euro-Office `web-apps` and `sdkjs`, patched at build time by the scripts in `build/`.
- **No server and no public HTTP API.** WorkSuite Office calls other WorkSuite services (OneAuth, WorkSuite
  Drive). It does not serve requests itself.

## A. Shared layout and icons (WorkSuite UI 0.3.0)

Owner decision 2026-12-06: every WorkSuite app uses **WorkSuite UI** as its one UI kit (global introduction:
https://github.com/Livezen-Technologies/Worksuite-UI/blob/main/INTRODUCTION.md). `@worksuite/admin-shell` is retired;
the earlier advice on this page to copy its static build into the start page, and not to use WorkSuite UI's elements,
no longer applies.

| Item | Value |
|------|-------|
| Launcher id | `office` (customer app) |
| Badge and product tag | `Console` and `OFFICE` |
| Kit route | `@worksuite/alpinejs` elements (`<ws-app-header>`, `<ws-app-sidebar>`, `<ws-app-launcher>`) on the start page |
| Kit packages | WorkSuite UI 0.3.0 release tarballs, vendored in `vendor/worksuite-ui/` (see its README) |
| Billing card | none: WorkSuite Office has no plan or subscription API |
| Operating system app icon | the Ring icon in `branding/icon` |

**Status:**

- This repository has no web page of its own. It builds the installers from submodules, so there is nothing here
  to draw the layout on. The kit tarballs are vendored here so the start page work has one pinned source.
- The **start page** (`desktop-apps/common/loginpage`) is the only web page, in an embedded Chromium view. Moving it to
  WorkSuite UI 0.3.0 (roadmap `OFF-UI-01`): copy `worksuite-ui.iife.js`, `worksuite-ui.css` and
  `worksuite-theme-init.js` from `vendor/worksuite-ui/worksuite-alpinejs-0.3.0.tgz` (`package/dist/`), draw the header
  and sidebar with the elements (rail entries Home, WorkSuite Drive, On this computer, Templates; Settings and Help at
  the foot), keep the WorkSuite sign-in as it is, and give the launcher the customer fallback list (SMTP, Mail, Domain,
  IoT, AI Studio) because the start page keeps no server-side OneAuth token for WorkSuite Account's `me/apps`. Add
  Playwright + axe tests (light, dark, right-to-left; phone, tablet, desktop). **Not done yet:** this work belongs in
  worksuite-office-desktop-apps and ships through a pin bump here, with a version, changelog and release notes.
- The native window chrome (title bar, tabs, menus) is drawn by Qt or Cocoa. It cannot host a web layout
  (roadmap `OFF-UI-03`); the branding is aligned instead (9.3.8).
- The editors keep the Euro-Office editor toolbar. Inside a desktop window that toolbar is the document UI,
  not a page header, so it stays.

## B. Sign-in (WorkSuite OneAuth)

WorkSuite Office signs in with a WorkSuite account in the browser, with one click through WorkSuite Desktop
(9.3.2), or through the WorkSuite OS credentials broker (9.3.7). It has no password form of its own. Without a
WorkSuite account it works on local files only.

This repository only pins the submodule, so the sign-in code is not here. When the code in
worksuite-office-desktop-apps is next changed, check it against OneAuth's `docs/api-contract.md`:

- **Issuer:** `https://auth.worksuitecloud.com/t/{tenant}`, found through `/.well-known/openid-configuration`.
- **Flow:** authorization code with PKCE `S256` only. The redirect is a loopback redirect (RFC 8252: the port
  may vary) or the `worksuiteoffice://` scheme, and it must match a redirect URI registered for the
  desktop client. Check the `iss` parameter on the response (RFC 9207). Never use the implicit or password grant.
- **Paste the sign-in code fallback (9.3.4):** it must still finish with a PKCE code exchange at
  `/oauth/token`, not by accepting a bearer token typed into the app.
- **Tokens:** read the tenant from the `tenant_id` claim and the user from `sub` (`usr_…`). Keep the refresh
  token in the operating system's keychain or credential store. Refresh tokens rotate, and a reused refresh
  token is rejected.
- **Signing out:** revoke at `/oauth/revoke`, and use `/oauth/logout` for the browser session.

## C. API Manager

Skipped. WorkSuite Office has no backend API, so there is nothing to put behind api.worksuitecloud.com and no
`WS-API-Gateway` identity assertion to accept. The WorkSuite Drive API that the start page calls belongs to
WorkSuite Drive and goes through that service's own API Manager setup.

## D. Other WorkSuite apps

- **WorkSuite Drive:** a section of the start page, with opening, saving and Save as working directly in Drive.
- **`worksuiteoffice://` links** open a WorkSuite Drive document in WorkSuite Office from other apps.
- **Gaps:**
  - The start page has no app launcher, so other WorkSuite apps cannot be opened from it. This will come with
    the admin shell's launcher.
  - Links to other WorkSuite apps should come from the launcher registry, not fixed URLs.
