/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React, { useRef } from 'react';
import { Box, Line } from 'folds';
import { useParams } from 'react-router-dom';
import { RoomView } from './RoomView';
import { ScreenSize, useScreenSizeContext } from '../../hooks/useScreenSize';
import {
  PowerLevelsContextProvider,
  usePowerLevels,
  usePowerLevelsState,
} from '../../hooks/usePowerLevels';
import { useRoom } from '../../hooks/useRoom';
import { RoomMembersAPIProvider, useCreateRoomMembersAPI } from '../../hooks/useRoomMembers';
import {
  PowerLevelTagsContextProvider,
  usePowerLevelTags,
  usePowerLevelTagsState,
} from '../../hooks/usePowerLevelTags';
import { usePendingMemberLoader, usePendingMembers } from '../../hooks/usePendingMembers';
import { useObservableValue, useObservableValueOptionally } from '../../hooks/useObservableValue';
import { useClient } from '../../hooks/useClient';
import { ThreadView } from './thread-view';
import { TimelineViewProvider } from './hooks/useTimeline';
import { CanMessageProvider } from './hooks/useCanMessage';

export function Room() {
  const { eventId } = useParams();
  const ct = useClient();
  const roomId = useRoom();
  const roomToTimeline = useObservableValue(ct.roomToTimeline);

  const timeline = roomToTimeline.get(roomId);
  const activeThread = useObservableValueOptionally(timeline?.activeThread);
  const threads = useObservableValueOptionally(timeline?.threads);
  const threadTimeline = activeThread ? threads?.get(activeThread.rootId) : undefined;
  const threadFocusRef = useRef<boolean>(false);

  const screenSize = useScreenSizeContext();
  const powerLevelStateResult = usePowerLevelsState(roomId);
  const powerLevels = usePowerLevels(powerLevelStateResult.value);
  const powerLevelTagsStateResult = usePowerLevelTagsState(roomId);
  const powerLevelTags = usePowerLevelTags(powerLevels, powerLevelTagsStateResult.value);
  const membersAPI = useCreateRoomMembersAPI(roomId);
  const membersPending = usePendingMembers(roomId);
  usePendingMemberLoader(roomId, membersPending);

  return (
    <RoomMembersAPIProvider value={membersAPI}>
      <PowerLevelsContextProvider value={powerLevels}>
        <PowerLevelTagsContextProvider value={powerLevelTags}>
          <CanMessageProvider>
            {timeline && (
              <Box grow="Yes">
                <TimelineViewProvider value={timeline}>
                  {!(threadTimeline && screenSize !== ScreenSize.Desktop) && (
                    <Box grow="Yes" direction="Column">
                      <Box grow="Yes">
                        <RoomView
                          key={roomId}
                          threadFocusRef={threadFocusRef}
                          timeline={timeline}
                          eventId={eventId}
                        />
                      </Box>
                    </Box>
                  )}
                </TimelineViewProvider>

                {threadTimeline && (
                  <TimelineViewProvider key={threadTimeline.threadId} value={threadTimeline}>
                    {screenSize === ScreenSize.Desktop && (
                      <Line variant="Background" direction="Vertical" size="300" />
                    )}
                    <ThreadView
                      threadTimeline={threadTimeline}
                      eventId={activeThread?.eventId}
                      threadFocusRef={threadFocusRef}
                      requestClose={() => timeline.closeThread()}
                    />
                  </TimelineViewProvider>
                )}
              </Box>
            )}
          </CanMessageProvider>
        </PowerLevelTagsContextProvider>
      </PowerLevelsContextProvider>
    </RoomMembersAPIProvider>
  );
}
