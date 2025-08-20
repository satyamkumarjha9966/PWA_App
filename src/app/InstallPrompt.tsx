"use client"

import { useEffect, useState } from "react"

type BeforeInstallPromptEvent = Event & {
    prompt: () => Promise<void>
    userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>
}

export default function InstallPrompt() {
    const [isIOS, setIsIOS] = useState(false)
    const [isInstalled, setIsInstalled] = useState(false)
    const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null)

    useEffect(() => {
        setIsIOS(/iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream)

        const alreadyStandalone =
            window.matchMedia('(display-mode: standalone)').matches ||
            (navigator as any).standalone === true
        if (alreadyStandalone) setIsInstalled(true)

        const handleBeforeInstallPrompt = (e: Event) => {
            e.preventDefault()
            setDeferredPrompt(e as BeforeInstallPromptEvent)
        }

        const handleAppInstalled = () => {
            setIsInstalled(true)
            setDeferredPrompt(null)
        }

        window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt as EventListener)
        window.addEventListener('appinstalled', handleAppInstalled)

        return () => {
            window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt as EventListener)
            window.removeEventListener('appinstalled', handleAppInstalled)
        }
    }, [])

    if (isInstalled) return null

    const showInstallPrompt = async () => {
        if (!deferredPrompt) return
        const promptEvent = deferredPrompt
        setDeferredPrompt(null)
        await promptEvent.prompt()
        try {
            await promptEvent.userChoice
        } catch {}
    }

    return (
        <div>
            {
                deferredPrompt ? (
                    <h3>Install Our PWA App</h3>
                ) : (
                    <h3>You Have Installed Our PWA App, Enjoy!</h3>
                )
            }
            {deferredPrompt && <button onClick={showInstallPrompt}>Add to Home Screen</button>}
            {isIOS && (
                <p>
                    To install this app on your iOS device, tap the share button
                    <span role="img" aria-label="share icon"> ⎋ </span>
                    and then "Add to Home Screen"
                    <span role="img" aria-label="plus icon"> ➕ </span>.
                </p>
            )}
        </div>
    )
}