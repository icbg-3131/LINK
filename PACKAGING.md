# Publication audit — 14 December 2026

- Application source, lockfile, original licence and copyright headers preserved.
- The uploaded room configuration is preserved. Its room ID passes the client's syntactic check; live membership was not checked.
- Restored the original non-secret `.npmrc` settings (`legacy-peer-deps=true`, `save-exact=true`) from the recorded development log. The original export excluded this file, which is required by the source-archive script and dependency resolution.
- Removed nine upstream Cinny workflows and unused inherited dependency-bot/PR configuration. Only the LINK Pages workflow remains. Kept upstream funding attribution and documentation.
- Replaced the main README with LINK-specific instructions; the original README is retained verbatim. Sanitised local personal filesystem paths in the historical checkpoint.
- Expanded ignore rules and checked the supplied text for common private-key and token patterns. This is not a full security audit or dependency vulnerability scan. Never add secrets to build inputs.
- Matching-source generation includes the original README, licence, package lock, config and build scripts; the application's source and licence download links remain unchanged.
- Package assembly and source archive generation checked locally. The complete npm install, TypeScript and production build could not be rerun here: the available Node version is older than the requirement and npm registry access is unavailable. The previous successful build is recorded in CHECKPOINT.md. GitHub Actions must pass before treating this package as deployed.
