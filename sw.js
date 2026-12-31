// SPDX-License-Identifier: GPL-3.0-or-later
// Takes the place of the service worker of the guest page where that was before, see index.html beside it.
// It empties what the old one kept and has no hand in loading. Until the page has taken it away, a call by a
// contact still shows a notification which leads there.
'use strict';

const MOVED = (navigator.language ?? '').startsWith('de')
  ? 'Amsel hat eine neue Adresse. Tippe, um mehr zu erfahren.' : 'Amsel has a new address. Tap to learn more.';

addEventListener('install', () => skipWaiting());
addEventListener('activate', event => event.waitUntil(caches.delete('amsel')));
addEventListener('push', event => event.waitUntil(registration.showNotification('Amsel',
  { body: MOVED, tag: 'call', navigate: registration.scope, data: registration.scope })));
addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data));
});
