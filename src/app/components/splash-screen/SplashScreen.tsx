/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import { Box, Text } from 'folds';
import React, { ReactNode } from 'react';
import * as css from './SplashScreen.css';
import LinkSVG from '../../../../public/res/svg/link.svg';

type SplashScreenProps = {
  footer?: ReactNode;
  children?: ReactNode;
};
export function SplashScreen({ footer, children }: SplashScreenProps) {
  return (
    <Box
      className={css.SplashScreen}
      direction="Column"
    >
      {children || (
        <Box grow="Yes" direction="Column" alignItems="Center" justifyContent="Center" gap="400">
          <img className={css.SplashLogo} src={LinkSVG} alt="" />
          <Text size="H2" align="Center">
            LINK
          </Text>
        </Box>
      )}
      <Box
        className={css.SplashScreenFooter}
        shrink="No"
        alignItems="Center"
        justifyContent="Center"
      >
        {footer}
      </Box>
    </Box>
  );
}
