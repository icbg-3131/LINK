/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React from 'react';
import {
  Navigate,
  Route,
  createBrowserRouter,
  createHashRouter,
  createRoutesFromElements,
} from 'react-router-dom';

import { ClientConfig } from '../hooks/useClientConfig';
import { AuthRoot, Login, Register, ResetPassword } from './auth';
import { LOGIN_PATH, REGISTER_PATH, RESET_PASSWORD_PATH, HOME_PATH } from './paths';
import { ClientBindAtoms, ClientRoot } from './client';
import { Group } from './client/link/Group';
import { ClientInitStorageAtom } from './client/ClientInitStorageAtom';
import { AuthRouteThemeManager } from './ThemeManager';
import { ReceiveSelfDeviceVerification } from '../components/DeviceVerification';
import { ClientRoomsNotificationPreferences } from './client/ClientRoomsNotificationPreferences';
import { AccountSelector, ClientAccountSelector } from './AccountSelector';

export const createRouter = (clientConfig: ClientConfig) => {
  const { hashRouter } = clientConfig;


  const routes = createRoutesFromElements(
    <Route>
      <Route index element={<AccountSelector />} />
      <Route element={<AuthRoot />}>
        <Route path={LOGIN_PATH} element={<Login />} />
        <Route path={REGISTER_PATH} element={<Register />} />
        <Route path={RESET_PASSWORD_PATH} element={<ResetPassword />} />
      </Route>

      <Route element={<ClientAccountSelector />}>
        <Route path="/home/:roomIdOrAlias?/:eventId?"
          element={
            <ClientInitStorageAtom>
              <AuthRouteThemeManager>
                <ClientRoot>
                  <ClientRoomsNotificationPreferences>
                    <ClientBindAtoms />
                    <Group />
                    <ReceiveSelfDeviceVerification />
                  </ClientRoomsNotificationPreferences>
                </ClientRoot>
              </AuthRouteThemeManager>
            </ClientInitStorageAtom>
          }
        />
      </Route>
      <Route path="/*" element={<Navigate to={HOME_PATH} replace />} />
    </Route>
  );

  if (hashRouter?.enabled) {
    return createHashRouter(routes, { basename: hashRouter.basename });
  }
  return createBrowserRouter(routes, {
    basename: import.meta.env.BASE_URL,
  });
};
