'use server'
 
import webpush, { PushSubscription as WebPushSubscription } from 'web-push';
 
webpush.setVapidDetails(
  'mailto:satyamkumarjhashivam@gmail.com',
  process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!,
  process.env.VAPID_PRIVATE_KEY!
)
 
let subscription: WebPushSubscription | null = null
// STORE IT LIKE THIS IN DATABASE TO STORE IN DB AND THEN USE IT TO SEND NOTIFICATIONS ********************************
// subscription {
//     endpoint: 'https://fcm.googleapis.com/fcm/send/fSUZ3snd3lU:APA91bE6PhDN1NC5SEbiR9hjDdgTPnXFh_OLWJ_cpP-wVMfbSjYbWFkP1q0hP6Qv3oT9h5990mmZYa-mv2z7OysxMMvwv_OagayhXOcNOfRg82W9aH_EvN__ecKgS4FAqCbyp51leyUb',
//     expirationTime: null,
//     keys: {
//       p256dh: 'BLZUwTBrzEmvq4dnvCO9rWOKIPAbxAJCJPiF5WIAzF8zwaeLerywbNZwcagMZdLwtmTURDWf-ncEO3z0xnAkwIQ',
//       auth: 'fvvzDXIAEINKtSlIKEhTEg'
//     }
//   }
 
export async function subscribeUser(sub: WebPushSubscription) {
  subscription = sub
  console.log('subscription', subscription)
  // In a production environment, you would want to store the subscription in a database
  // For example: await db.subscriptions.create({ data: sub })
  return { success: true }
}
 
export async function unsubscribeUser() {
  subscription = null
  console.log('unsubscribed')
  // In a production environment, you would want to remove the subscription from the database
  // For example: await db.subscriptions.delete({ where: { ... } })
  return { success: true }
}
 
export async function sendNotification(message: string) {
  if (!subscription) {
    throw new Error('No subscription available')
  }
 
  try {
    await webpush.sendNotification(
      subscription,
      JSON.stringify({
        title: 'Test Notification',
        body: message,
        icon: '/Notf.jpg',
      })
    )
    return { success: true }
  } catch (error) {
    console.error('Error sending push notification:', error)
    return { success: false, error: 'Failed to send notification' }
  }
}