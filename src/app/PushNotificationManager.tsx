'use client'
 
import { useState, useEffect } from 'react'
import { subscribeUser, unsubscribeUser, sendNotification } from './actions'
 
function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
 
  const rawData = window.atob(base64)
  const outputArray = new Uint8Array(rawData.length)
 
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i)
  }
  return outputArray
}

export default function PushNotificationManager() {
    const [isSupported, setIsSupported] = useState(false)
    const [subscription, setSubscription] = useState<PushSubscription | null>(
      null
    )
    const [message, setMessage] = useState('')
    const [subscriptionLoading, setSubscriptionLoading] = useState(false)
    const [unsubscriptionLoading, setUnsubscriptionLoading] = useState(false)
    const [notificationLoading, setNotificationLoading] = useState(false)
   
    useEffect(() => {
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        setIsSupported(true)
        registerServiceWorker()
      }
    }, [])
   
    async function registerServiceWorker() {
      const registration = await navigator.serviceWorker.register('/sw.js', {
        scope: '/',
        updateViaCache: 'none',
      })
      const sub = await registration.pushManager.getSubscription()
      setSubscription(sub)
    }
   
    async function subscribeToPush() {
      setSubscriptionLoading(true)
      const registration = await navigator.serviceWorker.ready
      const sub = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY!
        ),
      })
      setSubscription(sub)
      const serializedSub = JSON.parse(JSON.stringify(sub))
      await subscribeUser(serializedSub)
      setSubscriptionLoading(false)
    }
   
    async function unsubscribeFromPush() {
      setUnsubscriptionLoading(true)
      await subscription?.unsubscribe()
      setSubscription(null)
      await unsubscribeUser()
      setUnsubscriptionLoading(false)
    }
   
    async function sendTestNotification() {
      setNotificationLoading(true)
      if (subscription) {
        await sendNotification(message)
        setMessage('') 
      }
      setNotificationLoading(false)
    }
   
    if (!isSupported) {
      return <p>Push notifications are not supported in this browser.</p>
    }
   
    return (
      <div>
        <h3>Push Notifications Update</h3>
        {subscription ? (
          <>
            <p>You are subscribed to push notifications.</p>
            <button onClick={unsubscribeFromPush}>Unsubscribe</button>
            <br />
            <input
              type="text"
              placeholder="Enter notification message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
            />
            <button onClick={sendTestNotification}>Send Test</button>
          </>
        ) : (
          <>
            <p>You are not subscribed to push notifications.</p>
            <button onClick={subscribeToPush}>Subscribe</button>
          </>
        )}

        <br />
        <br />
        <br />
        <br />
        <br />
        {subscriptionLoading && <p>Subscribing...</p>}
        {unsubscriptionLoading && <p>Unsubscribing...</p>}
        {notificationLoading && <p>Sending notification...</p>}
      </div>
    )
  }