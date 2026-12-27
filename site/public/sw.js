/**
 * The worker for browsers that installed Hibi while it lived at "/".
 *
 * They keep asking for this file, and a 404 would leave the old worker serving
 * its cached app over the landing site forever. This one caches nothing and
 * answers no request, so pages come from the network again. It still delivers
 * reminders, because the push subscription hangs on it until the app under /app/
 * has made its own and unregisters this (features/notifications/push.ts).
 *
 * It waits like any update: the old app shows its "new version" prompt, which
 * sends SKIP_WAITING, so nobody loses a note they were writing.
 */
self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  // Workbox names its caches after the scope, so the app's own end in /app/.
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.endsWith(self.registration.scope))
            .map((name) => caches.delete(name)),
        ),
      ),
  )
})

self.addEventListener('push', (event) => {
  if (!event.data) return

  let payload
  try {
    payload = event.data.json()
  } catch {
    payload = { title: 'Hibi', body: event.data.text() }
  }

  event.waitUntil(
    self.registration.showNotification(payload.title, {
      body: payload.body,
      icon: '/app/pwa-192.png',
      badge: '/app/pwa-192.png',
      tag: payload.tag ?? 'hibi',
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  event.waitUntil(self.clients.openWindow('/app/'))
})
