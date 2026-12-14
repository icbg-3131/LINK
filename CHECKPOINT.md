# LINK 1.0 checkpoint — 14 December 2026

## Status

Working local Cinny 5.0.2 fork for one private encrypted desktop text conversation. TypeScript and the repository-path production build pass. **No live deployment, permanent room or production accounts were created.** The permanent room ID must be set by the operator after creating the real group. The current config deliberately leaves it blank for bootstrap. Never use the temporary QA room or credentials.

Scope is one group, persistent individual accounts, real-time text, history, encryption and simple invitations. Keep the inherited Matrix implementation. No new authentication service, calls, mobile work or other feature expansion is planned. The earlier README and HACKING documents describe upstream Cinny. Use this file for LINK.

## Run locally

The app root is the inner LINK folder containing package.json. The working snapshot had no Git metadata or configured remote. Keep a copy of this folder before connecting a repository.

```sh
cd ~/Developer/LINK/LINK
./start-link.command
```

The launcher uses Node.js 24.13.1 or newer with npm, installs locked dependencies if needed, and starts Vite on http://127.0.0.1:8080/. Alternatively run `npm ci` and then `npm start` from that folder. Stop with Ctrl+C. The final launcher edit has not been browser-tested. Development and deployed origins have separate browser sessions and device keys.

## What changed and where

- React, TypeScript, Vite and Cinny's existing Neurone Matrix client remain in place. No replacement backend or cryptography. Individual usernames, account selection, browser storage, sync, history, device verification and recovery use the upstream stack.
- LINK branding, dark defaults, login, title and icons. `src/app/pages/Router.tsx` keeps authentication, account selection and verification around the focused home route. `src/app/pages/client/link/` contains setup, header, styles and group policy. Notifications and unread title follow the selected room.
- `groupPolicy.ts` requests private visibility, invite-only joining, Megolm encryption, history from joining, forbidden guests and invite power level 50. It filters joined rooms and invites using membership, encryption and join rules. It excludes known DMs and typed rooms, and rejects joined rooms with world-readable history. A missing or unsupported invite state can hide an invitation. Matrix enforces access. The UI filter does not restrict what the account can sync in other clients.
- `Group.tsx` accepts or declines invitations explicitly. With a blank pin, a user can create or select an eligible group and save the choice in settings. A configured `groupRoomId` overrides that choice and hides alternate groups and creation. A URL alone cannot grant membership.
- Existing room timeline, composer, replies, edits, reactions, deletion, typing and member management are reused. Settings retain account and security controls. Chat send and edit paths no longer fall back to plaintext. Pending member loading precedes encryption recipient selection. Baseline type errors affecting member menus, space context, file types and room address rendering were corrected.
- `src/client/syncLatestEvent.ts` now requests an immediate startup snapshot so it does not hold up normal sync for 15 seconds. `src/client/MegolmBackup.ts` keeps an untrusted backup disabled pending verification, with an explicit failure if a restore remains untrusted. Neither change bypasses trust checks.
- `config.json`, `build.config.ts`, `vite.config.js`, `scripts/source.mjs` and `.github/workflows/pages.yml` handle runtime settings, deployment path, build and source distribution. Existing upstream files and unused features remain where practical.

## Evidence and limitations

- Before customization, installed locked dependencies and built Cinny. Local sign-in and reload worked. Baseline TypeScript reported 17 errors. ESLint reported a CSS parsing error and warnings, and Prettier flagged existing files. There was no upstream automated functional test suite.
- Earlier production build served at `http://127.0.0.1:17897/LINK/` with temporary local Synapse and separate Playwright Chromium profiles. Checked invalid password rejection, successful login, private room creation, admin invite, invite acceptance and absence of the invite button for an ordinary member. Two users exchanged readable messages. Observed ciphertext in Matrix `m.room.encrypted` sends. History decrypted after browser restart and login persisted. Reply, reaction, edit and deletion exercised. Unread controls appeared. Reactions and membership metadata are visible to the server.
- Cross-signing setup and a recovery-key verification on another browser reached Verified and Connected. Two unhandled untrusted-backup errors occurred before verification. Typing timed out despite a successful typing request. The two final code changes above address these findings but have **not** been retested in a browser. A verified device alone does not prove complete history recovery.
- Final checks passed with Node 26.13.1 and npm 11.20.0 using `npm run typecheck` and `LINK_BASE_PATH=/LINK/ NODE_OPTIONS=--max-old-space-size=4096 npm run build`. Vite emitted nonfatal warnings including sourcemaps. No further lint, automated suite or browser run after the scope correction. Pages runs TypeScript and production build only.
- Unverified areas include actual GitHub hosting, fixed-room pin across accounts, server-side denial of unauthorized actions, membership revocation, full recovery of old keys, device-to-device emoji verification, unread clearing and email onboarding. The header count may be missing and the composer is wide on desktop. No additional design work was attempted.
- Local test servers have been stopped. Temporary QA files, browser profiles, disposable test secrets and a pre-edit snapshot were left outside the project under `an external temporary QA directory`. Never publish that folder. No live credentials belong in this project.

## Next steps in order

1. Choose an always-on Matrix homeserver. The current default is matrix.org with custom servers allowed. Existing accounts are the fastest start. For a managed or self-hosted provider, put its Matrix server name in `homeserverList`, set `defaultHomeserver` to the corresponding zero-based index, and ensure HTTPS discovery and browser access work. GitHub Pages hosts only the frontend. The homeserver stores encrypted events, manages membership and runs while the Mac is off. Check its history retention and account policies.
2. Start locally, sign in as the owner, open Settings → Devices, set up verification and store the recovery key privately. Create one private group. Open the group title → General and copy the exact Room ID including the leading exclamation mark and server suffix.
3. Replace the empty `groupRoomId` in `config.json` with that ID. Keep hash routing enabled with basename `/`. This is the permanent deployment setting. Use the same room for everyone. The room ID is public configuration, never a password. Keep secrets, recovery keys, admin tokens and private npm credentials out of all build inputs including .npmrc.
4. Put the inner project contents including .github in a public GitHub repository on main. Exclude node_modules, dist, devAssets and local files. Use a trusted GitHub account or dedicated origin because browser storage is shared by origin. Review inherited upstream workflows before enabling Actions. In Settings → Pages select GitHub Actions, then run **Deploy LINK to GitHub Pages** or push to main. Enable Enforce HTTPS. The workflow obtains the base path from Pages and uploads dist. The expected URL is `https://OWNER.github.io/REPOSITORY/#/home/`. No Mac process is needed after deployment. No push was made here.
5. Sign in at the HTTPS URL, verify the new browser, then use Members → Invite with each friend's full Matrix ID. Friends sign in on the same site and accept their invite. Confirm two accounts can exchange and reload messages. Confirm an uninvited account cannot open the pinned group. Verify typing after restart, check recovery on a second device and confirm old messages decrypt before relying on backup. New members should not expect pre-join history.
6. Preserve Cinny copyright notices (Ajay Bura), AGPL-3.0-only LICENSE, attribution and matching source access. LINK changes are dated 14 December 2026. Keep the public source current. Check the Source code and License links on the deployed login screen. The build packages corresponding inputs as source.tar.gz and copies LICENSE.txt. Update the packaging list if new build inputs are added.

## Simplest invitation onboarding

For now, send the HTTPS LINK URL privately by email and invite the recipient's existing Matrix ID in Members. Sending the URL does not create an account or convey a room key. Each person needs a separate identity. No automated email invitation or registration bypass exists in this build.

For friends without accounts, the simplest next option is a managed Matrix provider that supports admin-provisioned accounts or emailed account activation. Create one identity per friend using the provider's admin tools, invite that ID to the pinned room and send the provider's individual activation instructions with the LINK URL. Confirm compatibility with the existing login screen before choosing a provider. If unavailable, use the provider's normal registration once. Keep account creation and email verification on the homeserver. Do not embed admin credentials in GitHub Pages or share a group password. No new authentication code was implemented.

## Publication packaging update

The uploaded config now pins the operator-selected room. The packaging copy restores the original safe npm configuration, retains only the LINK Pages workflow, and preserves upstream attribution. No production deployment or live room verification was performed during packaging.
