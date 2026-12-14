// LINK 1.0 • SPDX-License-Identifier: AGPL-3.0-only
import type { PostCreateRoomBody } from 'neurone/lib/api/matrix/client/v3/createRoom';
import type { ClientContext } from '../../../../client/context';

export const groupRequest = (name: string): PostCreateRoomBody => ({
  name: name.trim(),
  visibility: 'private',
  preset: 'private_chat',
  is_direct: false,
  power_level_content_override: { invite: 50 },
  initial_state: [
    { type: 'm.room.encryption', state_key: '', content: { algorithm: 'm.megolm.v1.aes-sha2' } },
    { type: 'm.room.join_rules', state_key: '', content: { join_rule: 'invite' } },
    { type: 'm.room.history_visibility', state_key: '', content: { history_visibility: 'joined' } },
    { type: 'm.room.guest_access', state_key: '', content: { guest_access: 'forbidden' } },
  ],
});

// Evaluate current state for this membership only. Old invites and left rooms
// can also appear in Cinny's combined encryptedRooms index.
export const eligibleGroups = (ct: ClientContext, membership: 'join' | 'invite', pinned?: string) => {
  const state = ct.state[membership];
  const encrypted = new Set(
    state.encryption.read.filter(({event}) => event.state_key === '' &&
      'algorithm' in event.content && event.content.algorithm === 'm.megolm.v1.aes-sha2')
      .map(({roomId}) => roomId)
  );
  const privateRooms = new Set(
    state.joinRules.read.filter(({event}) => event.state_key === '' &&
      'join_rule' in event.content && event.content.join_rule === 'invite')
      .map(({roomId}) => roomId)
  );
  return ct.rooms[membership].read.filter((id) =>
    (!pinned || pinned === id) && encrypted.has(id) && privateRooms.has(id) &&
    !ct.directRooms.read.has(id) && !ct.roomToType.read.get(id) &&
    (membership === 'invite' || ct.roomToHistoryVisibility.read.get(id) !== 'world_readable')
  );
};
