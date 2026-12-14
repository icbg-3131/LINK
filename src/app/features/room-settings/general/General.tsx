/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React, { useState } from 'react';
import { Box, Button, Icon, IconButton, Icons, Scroll, Text } from 'folds';
import { Page, PageContent, PageHeader } from '../../../components/page';
import { usePowerLevelsContext } from '../../../hooks/usePowerLevels';
import { useRoom } from '../../../hooks/useRoom';
import { RoomProfile, RoomEncryption } from '../../common-settings/general';
import { LeaveRoomPrompt } from '../../../components/leave-room-prompt';
import { useClientConfig } from '../../../hooks/useClientConfig';
import { useSetting } from '../../../state/hooks/settings';
import { useCloseRoomSettings } from '../../../state/hooks/roomSettings';
import { useRoomCreators } from '../../../hooks/useRoomCreators';
import { useRoomPermissions } from '../../../hooks/useRoomPermissions';

type GeneralProps = {
  requestClose: () => void;
};
export function General({ requestClose }: GeneralProps) {
  const room = useRoom();
  const {groupRoomId} = useClientConfig();
  const [,select] = useSetting('linkRoomId');
  const closeSettings = useCloseRoomSettings();
  const [leave, setLeave] = useState(false);
  const creators = useRoomCreators(room);
  const powerLevels = usePowerLevelsContext();
  const permissions = useRoomPermissions(creators, powerLevels);

  return (
    <Page>
      <PageHeader outlined={false}>
        <Box grow="Yes" gap="200">
          <Box grow="Yes" alignItems="Center" gap="200">
            <Text size="H3" truncate>
              General
            </Text>
          </Box>
          <Box shrink="No">
            <IconButton onClick={requestClose} variant="Surface">
              <Icon src={Icons.Cross} />
            </IconButton>
          </Box>
        </Box>
      </PageHeader>
      <Box grow="Yes">
        <Scroll hideTrack visibility="Hover">
          <PageContent>
            <Box direction="Column" gap="700">
              <RoomProfile permissions={permissions} />
              <Box direction="Column" gap="100">
                <Text size="L400">Invite-only group</Text>
                <RoomEncryption permissions={permissions} />
                <Text size="L400">Room ID</Text>
                <Text size="T300" style={{userSelect:'all', overflowWrap:'anywhere'}}>{room}</Text>
              </Box>
              <Box direction="Column" gap="300">
                {!groupRoomId && <Button variant="Secondary" fill="Soft" onClick={() => {closeSettings(); select(undefined);}}>Change group on this device</Button>}
                <Button variant="Critical" fill="Soft" onClick={() => setLeave(true)}>Leave group</Button>
                {leave && <LeaveRoomPrompt roomId={room} onCancel={() => setLeave(false)} onDone={closeSettings} />}
              </Box>
            </Box>
          </PageContent>
        </Scroll>
      </Box>
    </Page>
  );
}
