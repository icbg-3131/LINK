// SPDX-License-Identifier: AGPL-3.0-only
// Ship the matching build inputs, never the working directory or its secrets.
import { execFileSync } from 'node:child_process';
import { mkdirSync } from 'node:fs';

mkdirSync('devAssets', { recursive: true });
execFileSync('tar', [
  '-czf', 'devAssets/source.tar.gz', '--exclude=.DS_Store',
  'src', 'public', 'scripts', 'LICENSE', 'README.md', 'README.upstream.md', 'HACKING.md', 'CONTRIBUTING.md',
  'CHECKPOINT.md', 'PACKAGING.md', 'CODE_OF_CONDUCT.md',
  'index.html', 'config.json', 'call.config.json', 'build.config.ts', 'vite.config.js',
  'package.json', 'package-lock.json', 'tsconfig.json', '.node-version', '.npmrc',
  '.eslintrc.cjs', '.eslintignore', '.prettierignore', '.prettierrc.json',
  'start-link.command', '.github/workflows/pages.yml', '.gitignore',
  '.husky',
], { env: { ...process.env, COPYFILE_DISABLE: '1' } });
