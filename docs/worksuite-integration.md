# WorkSuite integration

How WorkSuite Office fits the WorkSuite integration standard: the shared shell (WorkSuite UI), sign-in through
WorkSuite OneAuth, APIs behind WorkSuite API Manager, and links to the other apps. This page records what is in
place and what is still missing. Native code lives in the `desktop-apps` submodule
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

## A. Shared shell and icons (WorkSuite UI)

| Item | Value |
|------|-------|
| Registry app id | `office` |
| Launcher icon | the registry icon for `office` (Lucide `FileText`), from `@worksuite/icons` `registryIcons` |
| Operating system app icon | the Ring icon in `branding/icon` |

**Status:**

- The native window chrome (title bar, tabs, menus) is drawn by Qt or Cocoa. It cannot host `<ws-app-header>`,
  `<ws-app-sidebar>` or `<ws-app-launcher>`. This is a known gap. The branding is aligned instead: the WorkSuite
  name, the WorkSuite app icon, and WorkSuite links in place of the vendor's (9.3.8).
- The **start page** is a web page, so it can use the shared shell. Put the standalone bundle
  (`worksuite-ui.iife.js` and `worksuite-ui.css` from Worksuite-UI's `adapters/codeigniter4/assets`, with a
  `WORKSUITE_UI_VERSION` file) in `desktop-apps/common/loginpage`, configure it with
  `<meta name="worksuite-config" content='{"appId":"office","issuer":"https://auth.worksuitecloud.com","clientId":"<desktop client id>"}'>`
  (the client id registered for WorkSuite Office in OneAuth), and replace the start page's own top bar and side menu with `<ws-app-header app-name="Office">` and
  `<ws-app-sidebar>`. The sidebar entries can use `navIcons` names: `Home` (Recent), `HardDrive` (WorkSuite
  Drive), `Folder` (On this computer), `FileText` (Templates), `Settings`. **Not done yet:** this work belongs in
  worksuite-office-desktop-apps and ships through a pin bump here.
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
    the shared header.
  - Links to other WorkSuite apps should come from the launcher registry, not fixed URLs.
