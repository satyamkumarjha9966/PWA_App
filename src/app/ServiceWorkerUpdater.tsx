// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// // we can add loader here
// 'use client'

// import { useEffect, useRef, useState } from 'react'

// // This component exposes a manual update flow for the PWA:
// // - Shows current SW version
// // - Checks for updates on demand
// // - Applies updates only when the user clicks the button

// export default function ServiceWorkerUpdater() {
//   const [version, setVersion] = useState<string | null>(null)
//   const [updateAvailable, setUpdateAvailable] = useState(false)
//   const registrationRef = useRef<ServiceWorkerRegistration | null>(null)

//   useEffect(() => {
//     if (!('serviceWorker' in navigator)) return

//     const onMessage = (event: MessageEvent) => {
//       const data = event.data
//       if (data && data.type === 'VERSION') {
//         setVersion(String(data.version))
//       }
//     }
//     navigator.serviceWorker.addEventListener('message', onMessage)

//     // Get current version from SW (if already controlling)
//     navigator.serviceWorker.controller?.postMessage({ type: 'GET_VERSION' })

//     // Track updatefound to show the update button
//     navigator.serviceWorker.getRegistration().then((registration) => {
//       if (!registration) return
//       registrationRef.current = registration

//       const onUpdateFound = () => {
//         // A new ServiceWorker is installing → an update is available.
//         setUpdateAvailable(true)
//       }

//       registration.addEventListener('updatefound', onUpdateFound)

//       // If a waiting worker already exists (e.g., page reloaded), show update option
//       if (registration.waiting) setUpdateAvailable(true)

//       // Ask the active SW for its version
//       if (registration.active) registration.active.postMessage({ type: 'GET_VERSION' })
//     })

//     return () => {
//       navigator.serviceWorker.removeEventListener('message', onMessage)
//     }
//   }, [])

//   // Triggers the browser to check for updates without installing them automatically
//   const checkForUpdate = async () => {
//     const reg = registrationRef.current || (await navigator.serviceWorker.getRegistration())
//     if (!reg) return
//     try {
//       await reg.update()
//       // If a new SW is found, updatefound event will set updateAvailable
//     } catch (e) {
//       // no-op: update may be throttled by the browser
//     }
//   }

//   // Applies the waiting update by telling SW to skipWaiting, then reloads clients to get the new code
//   const applyUpdate = async () => {
//     const reg = registrationRef.current || (await navigator.serviceWorker.getRegistration())
//     if (!reg) return
//     const waiting = reg.waiting
//     if (waiting) {
//       waiting.postMessage({ type: 'SKIP_WAITING' })
//       // When the SW activates, it will claim clients; we reload to ensure the new version is controlling
//       waiting.addEventListener('statechange', () => {
//         if (waiting.state === 'activated') {
//           window.location.reload()
//         }
//       })
//     }
//   }

//   return (
//     <div>
//       {/* Display current PWA version as reported by Service Worker */}
//       <p>PWA Version: {version ?? 'Loading...'}</p>
//       <div style={{ display: 'flex', gap: 8 }}>
//         {/* Button to manually check for updates (does not auto-apply) */}
//         <button onClick={checkForUpdate}>Check for update</button>
//         {/* Button to apply update only when a new SW is ready */}
//         <button onClick={applyUpdate} disabled={!updateAvailable}>
//           {updateAvailable ? 'Update available – Apply now' : 'No update ready'}
//         </button>
//       </div>
//     </div>
//   )
// }
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
// // ******************************** VERY IMP - DISABLE AUTO UPDATE - 3 ********************************
