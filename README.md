# LINK 1.0

A minimal, invite-only, end-to-end encrypted desktop web group chat, based on [Cinny 5.0.2](https://github.com/cinnyapp/cinny).

## Features

- One configured Matrix room, with individual accounts and persistent browser sessions.
- Real-time encrypted text messages and message history; replies, edits, reactions and deletion use the inherited Matrix implementation.
- Private, invite-only room creation with encryption enabled. The configured room ID limits LINK's interface, not the entire Matrix account.
- Desktop-first dark interface, member controls and existing device verification and key recovery settings.

## Run locally

Requires Node.js 24.13.1 or newer and npm. From the repository root:

```sh
./start-link.command
```

Or run `HUSKY=0 npm ci` followed by `npm start`. Visit http://127.0.0.1:8080/.

## Deploy on GitHub Pages

1. Create a public repository named `LINK` and push this source to `main`.
2. Open Settings → Pages and select **GitHub Actions** as the publishing source.
3. Open Actions → Deploy LINK to GitHub Pages → Run workflow (main). The workflow installs locked dependencies, checks TypeScript, builds the repository-relative site, and publishes `dist/`.
4. Enable HTTPS and open the URL shown by Pages. For the intended repository it is `https://icbg-3131.github.io/LINK/`.
5. Sign in and verify the deployed browser as a new device. Invite friends using their full Matrix IDs. Each friend needs an individual Matrix account; email-only onboarding is not implemented.

The supplied `config.json` is already pinned to the operator's chosen room. Its ID is public deployment configuration, not an invitation or password. Change it only if moving to a different room. GitHub Pages hosts the frontend; the homeserver handles accounts and encrypted events. No local Mac process needs to remain running after deployment.

## Development and verification

```sh
HUSKY=0 npm ci
npm run typecheck
LINK_BASE_PATH=/LINK/ npm run build
```

See [CHECKPOINT.md](CHECKPOINT.md) for the recorded local tests and outstanding issues, and [PACKAGING.md](PACKAGING.md) for the publication audit. Prior local tests exercised two-account encrypted messaging and session persistence. The final typing and backup fixes have not been retested in a browser. The live Pages deployment and the permanent room still need acceptance testing.

## Privacy and security

Message content is encrypted by the Matrix client. The website operator and homeserver may still observe metadata; reactions and membership events can be visible. Encryption cannot protect messages on a compromised or monitored endpoint. Never commit access tokens, passwords, recovery keys, private keys or local test data. Only invite consenting users. Do not treat a pinned room ID as an access-control secret.

## Licence and attribution

LINK is a modified version of Cinny 5.0.2. Cinny Project, copyright 2021–present Ajay Bura and contributors. See the [original upstream README](README.upstream.md), [upstream project](https://cinny.in/) and [LICENSE](LICENSE). LINK modifications dated 14 December 2026; packaging and deployment documentation updated the same day. Licensed under GNU Affero General Public License v3.0 only (AGPL-3.0-only). Original source notices are preserved. The build publishes matching source inputs as `source.tar.gz` and a copy of the licence as `LICENSE.txt`.
