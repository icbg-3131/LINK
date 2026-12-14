// LINK 1.0 • SPDX-License-Identifier: AGPL-3.0-only
import React, { useCallback } from 'react';
import { Box, Button, color, Input, Scroll, Text } from 'folds';
import { Navigate } from 'react-router-dom';
import { postCreateRoom, PostCreateRoomOK } from 'neurone/lib/api/matrix/client/v3/createRoom';
import { postJoin, postLeave } from 'neurone/lib/api/matrix/client/v3/rooms';
import { parseMatrixResp, printMatrixError } from 'neurone/lib/matrix-request';
import { useClient } from '../../../hooks/useClient';
import { useClientConfig } from '../../../hooks/useClientConfig';
import { useObservableValue } from '../../../hooks/useObservableValue';
import { useSetting } from '../../../state/hooks/settings';
import { useInviteRooms } from '../../../hooks/storage/useInviteRooms';
import { RoomProvider } from '../../../hooks/useRoom';
import { Room } from '../../../features/room';
import { AsyncStatus, useAsyncCallback } from '../../../hooks/useAsyncCallback';
import { useSelectedRoom } from '../../../hooks/router/useSelectedRoom';
import { getHomeRoomPath } from '../../pathUtils';
import { RoomSettingsRenderer } from '../../../features/room-settings';
import { UserRoomProfileRenderer } from '../../../components/UserRoomProfileRenderer';
import { ClientNonUIFeatures } from '../ClientNonUIFeatures';
import { GroupHeader } from './GroupHeader';
import { eligibleGroups, groupRequest } from './groupPolicy';
import * as css from './link.css';

function useGroups(membership: 'join' | 'invite') {
  const ct = useClient();
  const { groupRoomId } = useClientConfig();
  useObservableValue(ct.rooms[membership]);
  useObservableValue(ct.state[membership].encryption);
  useObservableValue(ct.state[membership].joinRules);
  useObservableValue(ct.roomToType);
  useObservableValue(ct.directRooms);
  useObservableValue(ct.roomToHistoryVisibility);
  return eligibleGroups(ct, membership, groupRoomId);
}

function GroupSetup({groups}: {groups:string[]}) {
  const ct = useClient();
  const {groupRoomId} = useClientConfig();
  const [saved, select] = useSetting('linkRoomId');
  const names = useObservableValue(ct.roomToName);
  const joined = useObservableValue(ct.rooms.join);
  const firstSync = useObservableValue(ct.firstSync);
  const eligible = useGroups('invite');
  const invites = useInviteRooms().value?.filter(i => !i.isDirect && !i.isSpace && eligible.includes(i.roomId)) ?? [];
  const target = groupRoomId || saved;
  const [state, run] = useAsyncCallback(useCallback(async (action: 'create'|'join'|'decline', value: string) => {
    if (action === 'create') {
      if (groupRoomId || !value.trim()) return false;
      const result = await ct.requestAuthJSON(postCreateRoom({body: groupRequest(value)}));
      const [err,data] = await parseMatrixResp<PostCreateRoomOK>(result);
      if (err) throw new Error(printMatrixError(err));
      select(data.room_id);
      return true;
    }
    if (!eligibleGroups(ct,'invite',groupRoomId).includes(value)) throw new Error('This invitation is no longer available.');
    const params = {pathParams:{roomId:value},body:{}};
    const response = await ct.requestAuthJSON(action === 'join' ? postJoin(params) : postLeave(params));
    const [err] = await parseMatrixResp(response);
    if (err) throw new Error(printMatrixError(err));
    if (action === 'join' && !groupRoomId) select(value);
    return action === 'join';
  }, [ct, groupRoomId, select]));
  const act = (action: 'create'|'join'|'decline', value: string) => {
    // useAsyncCallback exposes the error for the inline alert.
    run(action, value).catch(() => undefined);
  };
  const pending = state.status === AsyncStatus.Loading || firstSync;
  const waiting = state.status === AsyncStatus.Success && !!state.data && !!target && !joined.includes(target);

  return (
    <Scroll hideTrack visibility="Hover">
      <Box direction="Column" style={{minHeight:'100%'}}>
        <main className={css.Setup}>
          <Box direction="Column" gap="200">
            <h1>{groupRoomId ? 'Your private group' : 'Set up your group'}</h1>
            <Text priority="400" size="T300">{ct.session.userId}</Text>
          </Box>
          {firstSync && <p role="status">Checking your membership…</p>}
          {!firstSync && target && joined.includes(target) && (
            <Text role="alert" style={{color:color.Warning.Main}}>Chat paused. This room must be invite-only, use supported encryption and keep its history private.</Text>
          )}
          {waiting && target && !joined.includes(target) && <p role="status">Waiting for the group to sync…</p>}
          {!firstSync && !waiting && !invites.length && (!target || !joined.includes(target)) &&
            <p>Ask a group admin to invite your Matrix ID. Your invitation will appear here.</p>}
          {invites.map(i => (
            <Box className={css.Choice} direction="Column" gap="200" key={i.roomId}>
              <Text size="H4">{i.roomName}</Text>
              <Text size="T300">Invited by {i.senderId}</Text>
              <Text size="T200" priority="400">{i.roomId}</Text>
              <Box gap="200">
                <Button variant="Primary" disabled={pending || waiting} onClick={() => act('join', i.roomId)}>Accept invite</Button>
                <Button variant="Secondary" fill="Soft" disabled={pending || waiting} onClick={() => act('decline', i.roomId)}>Decline</Button>
              </Box>
            </Box>
          ))}
          {!groupRoomId && !firstSync && !waiting && (
            <>
              {groups.length > 0 && (
                <Box direction="Column" gap="200">
                  <Text size="H5">Open an encrypted group</Text>
                  {groups.map(id => (
                    <Box key={id} as="button" type="button" direction="Column" className={css.Choice} onClick={() => select(id)} disabled={pending}>
                      <Text size="B400">{names.get(id) || 'Private group'}</Text>
                      <Text size="T200" priority="400">{id}</Text>
                    </Box>
                  ))}
                </Box>
              )}
              <Box as="form" direction="Column" gap="300" onSubmit={(event) => {
                event.preventDefault();
                if (!pending) act('create', String(new FormData(event.currentTarget).get('groupName')));
              }}>
                <Text as="label" htmlFor="groupName" size="H5">Create a private group</Text>
                <Input name="groupName" id="groupName" placeholder="Group name" required pattern=".*\S.*" maxLength={100} size="500" variant="SurfaceVariant" outlined />
                <Text size="T300" priority="400">Only invited members can join. Messages are end-to-end encrypted.</Text>
                <Button type="submit" size="500" variant="Primary" disabled={pending}>Create group</Button>
              </Box>
            </>
          )}
          {state.status === AsyncStatus.Error && <Text role="alert" style={{color: color.Critical.Main}}>{state.error instanceof Error ? state.error.message : 'Could not update the group. Please try again.'}</Text>}
        </main>
      </Box>
    </Scroll>
  );
}

export function Group() {
  const {groupRoomId} = useClientConfig();
  const [saved] = useSetting('linkRoomId');
  const groups = useGroups('join');
  const target = groupRoomId || saved;
  const active = target && groups.includes(target) ? target : undefined;
  const routeRoom = useSelectedRoom();
  if (active && routeRoom !== active) return <Navigate to={getHomeRoomPath(active)} replace />;

  return (
    <Box grow="Yes" direction="Column">
      <ClientNonUIFeatures roomId={active} />
      <GroupHeader roomId={active} />
      {active ? (
        <RoomProvider key={active} value={active}>
          <Room />
          <RoomSettingsRenderer />
          <UserRoomProfileRenderer />
        </RoomProvider>
      ) : <GroupSetup groups={groups} />}
    </Box>
  );
}
