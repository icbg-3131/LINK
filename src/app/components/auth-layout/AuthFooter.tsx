/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React from 'react';
import { Box } from 'folds';
import * as css from './styles.css';

export function AuthFooter() {
  return (
    <Box className={css.AuthFooter} justifyContent="Center" gap="400" wrap="Wrap">
      <a href="https://cinny.in" target="_blank" rel="noreferrer">Based on Cinny</a>
      <a href={`${import.meta.env.BASE_URL  }source.tar.gz`} download>Source code</a>
      <a href={`${import.meta.env.BASE_URL  }LICENSE.txt`} target="_blank" rel="noreferrer">License</a>
    </Box>
  );
}
