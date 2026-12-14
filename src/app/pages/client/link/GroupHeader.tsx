// LINK 1.0 • SPDX-License-Identifier: AGPL-3.0-only
import React, { useState } from 'react';
import { Avatar, Box, Icon, IconButton, Icons, Text } from 'folds';
import { Link } from 'react-router-dom';
import { AuthLogo } from '../../../components/auth-layout';
import { Modal500 } from '../../../components/Modal500';
import { UserAvatar } from '../../../components/user-avatar';
import { Settings } from '../../../features/settings';
import { useUserProfile } from '../../../hooks/useUserProfile';
import { useClient } from '../../../hooks/useClient';
import { useObservableValue } from '../../../hooks/useObservableValue';
import { useMediaAuthentication } from '../../../hooks/useMediaAuthentication';
import { useOpenRoomSettings } from '../../../state/hooks/roomSettings';
import { RoomSettingsPage } from '../../../state/roomSettings';
import { getMxIdLocalPart } from '../../../utils/matrix';
import { nameInitials } from '../../../utils/common';
import { mxcToHttp } from '../../../../client/mxcToHttp';
import { getRootPath } from '../../pathUtils';
import { UnverifiedTab } from '../sidebar/UnverifiedTab';
import * as css from './link.css';

export function GroupHeader({roomId}: {roomId?: string}) {
  const ct = useClient();
  const { userId, baseUrl } = ct.session;
  const profile = useUserProfile(userId);
  const useAuthentication = useMediaAuthentication();
  const name = profile?.displayName || getMxIdLocalPart(userId) || userId;
  const avatar = profile?.avatarUrl ? mxcToHttp(baseUrl,profile.avatarUrl,useAuthentication).thumbnail({width:80,height:80,method:'crop'}) : undefined;
  const roomNames = useObservableValue(ct.roomToName);
  const summaries = useObservableValue(ct.roomToSummary);
  const members = roomId ? summaries.get(roomId)?.['m.joined_member_count'] : undefined;
  const [settings, setSettings] = useState(false);
  const closeSettings = () => setSettings(false);
  const openRoomSettings = useOpenRoomSettings();

  return (
    <header className={css.Header}>
      <div className={css.Brand} data-chat={roomId ? true : undefined}>
        <AuthLogo />
        <span>LINK</span>
      </div>
      <Box grow="Yes" alignItems="Center">
        {roomId && (
          <button type="button" className={css.GroupTitle} aria-label="Group settings" title="Group settings" onClick={() => openRoomSettings(roomId)}>
            <Text size="H4" truncate>{roomNames.get(roomId) || 'Private group'}</Text>
            <span className={css.Security}>
              <Icon src={Icons.Lock} size="50" />
              <span>End-to-end encrypted</span>
            </span>
          </button>
        )}
      </Box>
      <Box shrink="No" alignItems="Center" gap="100">
        <UnverifiedTab />
        {roomId && (
          <button type="button" className={css.Members} title="Members" aria-label="Members"
            onClick={() => openRoomSettings(roomId, undefined, {page: RoomSettingsPage.MembersPage})}>
            <svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <circle cx="9" cy="8" r="4" />
              <path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2m1-17a4 4 0 0 1 0 8m2 3a4 4 0 0 1 3 4v2" />
            </svg>
            {members}
          </button>
        )}
        <IconButton aria-label="Settings" title="Settings" onClick={() => setSettings(true)}><Icon src={Icons.Setting} /></IconButton>
        <Link className={css.Account} to={getRootPath()} aria-label="Switch accounts" title={userId}>
          <Avatar size="300" radii="Pill">
            <UserAvatar userId={userId} src={avatar} renderFallback={() => <Text size="H5">{nameInitials(name)}</Text>} />
          </Avatar>
        </Link>
      </Box>
      {settings && <Modal500 requestClose={closeSettings}><Settings requestClose={closeSettings} /></Modal500>}
    </header>
  );
}
