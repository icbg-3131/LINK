/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import { style, globalStyle } from '@vanilla-extract/css';
import { recipe } from '@vanilla-extract/recipes';
import { color, config, toRem } from 'folds';

export const AuthLayout = style({
  minHeight: '100%',
  backgroundColor: color.Background.Container,
  color: color.Background.OnContainer,
  padding: 'clamp(20px, 5vw, 48px) 20px 0',
});

export const AuthCard = style({
  maxWidth: toRem(392), width: '100%', gap: toRem(30),
});

export const AuthLogo = recipe({
  base: { width: '1.2em', height: '1.2em' },
  variants: { large: { true: { width: toRem(42), height: toRem(42) } } },
});

export const Brand = style({
  display: 'flex', alignItems: 'center', gap: toRem(16), fontSize: toRem(42),
  lineHeight: 1, letterSpacing: '0.13em', fontWeight: 850,
  marginBottom: 'clamp(6px, 2vh, 24px)',
});

export const Title = style({ margin: 0, fontSize: toRem(30), letterSpacing: '-0.03em' });
export const AuthCardContent = style({ gap: config.space.S400 });
globalStyle(`${AuthCardContent  } label`, { fontSize: toRem(14), lineHeight: 1.5 });
globalStyle(`${AuthCardContent  } input`, { fontSize: toRem(16) });
globalStyle(`${AuthCardContent  } button[type=submit]`, {
  marginTop: config.space.S200, minHeight: toRem(50), borderRadius: toRem(9),
});

export const AuthFooter = style({
  padding: '16px 0 max(26px, env(safe-area-inset-bottom))',
  fontSize: toRem(13), color: '#b3b7bf',
});
globalStyle(`${AuthFooter  } a`, { color: 'inherit' });
