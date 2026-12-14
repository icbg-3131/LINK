/*
Cinny Project
Copyright 2021-present Ajay Bura
SPDX-License-Identifier: AGPL-3.0-only
https://cinny.in

Please see LICENSE file in root of repository for full details.
*/

import React, { useCallback, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSetting } from '../../state/hooks/settings';
import { roomToNotificationsAtom } from '../../state/room/roomToNotifications';
import { notificationPermission, setFavicon, tryNotify } from '../../utils/dom';
import LogoSVG from '../../../../public/res/svg/link.svg';
import LogoUnreadSVG from '../../../../public/res/svg/link-unread.svg';
import { useRoomNotifications, useRoomTotalNotifications } from '../../state/hooks/roomNotifications';
import { getHomePath } from '../pathUtils';
import NotificationSound from '../../../../public/sound/notification.ogg';
import { useSound } from '../../hooks/useSound';

function SystemEmojiFeature() {
  const [twitterEmoji] = useSetting('twitterEmoji');

  if (twitterEmoji) {
    document.documentElement.style.setProperty('--font-emoji', 'Twemoji');
  } else {
    document.documentElement.style.setProperty('--font-emoji', 'Twemoji_DISABLED');
  }

  return null;
}

function PageZoomFeature() {
  const [pageZoom] = useSetting('pageZoom');

  if (pageZoom === 100) {
    document.documentElement.style.removeProperty('font-size');
  } else {
    document.documentElement.style.setProperty('font-size', `calc(1em * ${pageZoom / 100})`);
  }

  return null;
}

function FaviconUpdater({roomId}: { roomId?: string }) {
  const notifications = useRoomNotifications(roomId ?? '', roomToNotificationsAtom);
  const total = useRoomTotalNotifications(notifications);
  useEffect(() => {
    setFavicon(total?.count ? LogoUnreadSVG : LogoSVG);
    document.title = total?.count ? `(${  total.count  }) LINK` : 'LINK';
    return () => {
      setFavicon(LogoSVG);
      document.title = 'LINK';
    };
  }, [total?.count]);
  return null;
}

function MessageNotifications({roomId}: {roomId:string}) {

  const navigate = useNavigate();
  const notifRef = useRef<Notification>();

  const { play } = useSound(NotificationSound);

  const roomNotifications = useRoomNotifications(roomId, roomToNotificationsAtom);
  const count = useRoomTotalNotifications(roomNotifications)?.count ?? 0;
  const prevNotificationCount = useRef(count);

  const [showNotifications] = useSetting('showNotifications');
  const [notificationSound] = useSetting('isNotificationSounds');

  const notify = useCallback(
    (total: number) => {
      const noti = new window.Notification(total === 1 ? 'New message' : `${total} new messages`, {
        icon: LogoSVG,
        badge: LogoSVG,
        body: 'You have unread notifications in LINK.',
        silent: true,
        tag: 'link-messages',
      });

      noti.onclick = () => {
        if (!window.closed) navigate(getHomePath());
        noti.close();
        notifRef.current = undefined;
      };

      notifRef.current?.close();
      notifRef.current = noti;
    },
    [navigate]
  );

  useEffect(() => {
    const previousCount = prevNotificationCount.current;
    prevNotificationCount.current = count;
    if (document.hasFocus()) return;

    if (count > previousCount) {
      if (notificationSound) {
        play();
      }

      if (showNotifications && notificationPermission('granted')) {
        tryNotify(() => notify(count));
      }
    }

  }, [count, notificationSound, showNotifications, notify, play]);

  return null;
}

export function ClientNonUIFeatures({roomId}: {roomId?:string}) {
  return (
    <>
      <SystemEmojiFeature />
      <PageZoomFeature />
      <FaviconUpdater roomId={roomId} />
      {roomId && <MessageNotifications key={roomId} roomId={roomId} />}
    </>
  );
}
