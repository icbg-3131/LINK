/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React, { ReactNode } from 'react';
import { Box, Scroll } from 'folds';


import * as css from './styles.css';

import LinkSVG from '../../../../public/res/svg/link.svg';
import { AuthFooter } from './AuthFooter';

export function AuthLogo({ large }: { large?: boolean }) {
  return <img className={css.AuthLogo({ large })} src={LinkSVG} alt="" />;
}

type AuthLayoutProps = {
  center?: boolean;
  children?: ReactNode;
  header?: ReactNode;
};
export function AuthLayout({ center = true, header, children }: AuthLayoutProps) {
  return (
    <Scroll variant="Background" visibility="Hover" size="0" hideTrack>
      <Box
        className={css.AuthLayout}
        direction="Column"
        alignItems="Center"
        gap="400"
      >
        <Box
          style={{ width: '100%' }}
          grow="Yes" justifyContent={center ? 'Center' : undefined}
          alignItems="Center"
          direction="Column"
        >
          <Box direction="Column" className={css.AuthCard}>
            {header}
            <Box className={css.AuthCardContent} direction="Column">
              {children}
            </Box>
          </Box>
        </Box>
        <AuthFooter />
      </Box>
    </Scroll>
  );
}
