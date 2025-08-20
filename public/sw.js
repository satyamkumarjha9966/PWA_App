  // PWA versioning: bump this string to publish a new app version.
  // The page can request this value to display it in the UI.
  const SW_VERSION = '1.0.1'

  self.addEventListener('push', function (event) {
      if (event.data) {
        const data = event.data.json()
        const options = {
          body: data.body,
          icon: data.icon || '/icon.png',
          badge: '/badge.png',
          vibrate: [100, 50, 100],
          data: {
            dateOfArrival: Date.now(),
            primaryKey: '2',
          },
        }
        event.waitUntil(self.registration.showNotification(data.title, options))
      }
    })
    
    self.addEventListener('notificationclick', function (event) {
      console.log('Notification click received.')
      event.notification.close()
      event.waitUntil(clients.openWindow('http://localhost:3000'))
    })

    // // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
    // // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
    // // Manual update flow:
    // // - We DO NOT call skipWaiting() automatically, so the new SW waits.
    // // - The page can send a message of type 'SKIP_WAITING' to apply the update on demand.
    // // - The page can also ask for the SW version via 'GET_VERSION'.
    // self.addEventListener('message', (event) => {
    //   const msg = event.data
    //   if (!msg || typeof msg !== 'object') return

    //   if (msg.type === 'GET_VERSION') {
    //     if (event.source && 'postMessage' in event.source) {
    //       event.source.postMessage({ type: 'VERSION', version: SW_VERSION })
    //     } else {
    //       self.clients.matchAll({ type: 'window' }).then((clientList) => {
    //         for (const client of clientList) {
    //           client.postMessage({ type: 'VERSION', version: SW_VERSION })
    //         }
    //       })
    //     }
    //   }

    //   if (msg.type === 'SKIP_WAITING') {
    //     self.skipWaiting()
    //   }
    // })

    // // Ensure updated SW takes control after activation, but only after user approves update.
    // self.addEventListener('activate', (event) => {
    //   event.waitUntil(self.clients.claim())
    // })
    // // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
    // // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************

    // ******************************** VERY IMP ********************************
  //   Remember to test your service worker thoroughly to ensure it behaves as expected across different devices and browsers. Also, make sure to update the 'https://your-website.com' link in the notificationclick event listener to the appropriate URL for your application.