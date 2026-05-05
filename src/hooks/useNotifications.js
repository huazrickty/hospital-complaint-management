import { useState, useEffect, useRef } from 'react'
import { getToken, onMessage } from 'firebase/messaging'
import { doc, updateDoc } from 'firebase/firestore'
import { getMessagingInstance, db } from '../lib/firebase'
import { useAuth } from '../context/AuthContext'

// TODO: Replace with your VAPID key from Firebase Console →
//       Project Settings → Cloud Messaging → Web Push certificates → Generate key pair
const VAPID_KEY = 'BGCcXXzIYBXQd7xSnSHBiCuynhwavTVqy-l2uhHlE5y_LzRz517qwf24rPh_s6J-TtkQtc9OYeW4PMw7bIU1SfY'

export function useNotifications({ onForegroundMessage } = {}) {
  const { user } = useAuth()
  const [isEnabled,  setIsEnabled]  = useState(false)
  const [isDenied,   setIsDenied]   = useState(false)
  const [isLoading,  setIsLoading]  = useState(false)
  const [msgInstance, setMsgInstance] = useState(null)
  const onMessageRef = useRef(onForegroundMessage)
  onMessageRef.current = onForegroundMessage

  // Init messaging async (only works in HTTPS + supported browsers)
  useEffect(() => {
    getMessagingInstance().then(m => {
      if (m) setMsgInstance(m)
      else console.warn('[FCM] Messaging not supported in this browser/environment')
    })
  }, [])

  // Check current permission state on mount
  useEffect(() => {
    if (!('Notification' in window)) return
    if (Notification.permission === 'granted') setIsEnabled(true)
    if (Notification.permission === 'denied')  setIsDenied(true)
  }, [])

  // Listen for foreground messages
  useEffect(() => {
    if (!isEnabled || !msgInstance) return
    const unsub = onMessage(msgInstance, (payload) => {
      console.log('[FCM] Foreground message:', payload)
      if (onMessageRef.current) onMessageRef.current(payload)
      // Show browser notification for foreground messages
      if (Notification.permission === 'granted') {
        new Notification(payload.notification?.title || 'Notification', {
          body: payload.notification?.body || '',
          icon: '/pwa-192x192.png',
        })
      }
    })
    return unsub
  }, [isEnabled, msgInstance])

  async function requestPermission() {
    if (!user) return
    if (!('Notification' in window)) {
      console.warn('[FCM] Browser does not support notifications')
      return
    }

    setIsLoading(true)
    try {
      const messaging = await getMessagingInstance()
      if (!messaging) {
        console.warn('[FCM] Messaging not supported in this environment')
        return
      }

      const permission = await Notification.requestPermission()
      console.log('[FCM] Permission result:', permission)
      if (permission !== 'granted') {
        setIsDenied(permission === 'denied')
        return
      }

      const swReg = await navigator.serviceWorker.ready
      console.log('[FCM] Service worker ready:', swReg.scope)

      const token = await getToken(messaging, {
        vapidKey: VAPID_KEY,
        serviceWorkerRegistration: swReg,
      })
      console.log('[FCM] Token:', token)

      if (!token) {
        console.warn('[FCM] No token received — check VAPID key and service worker')
        return
      }

      await updateDoc(doc(db, 'users', user.uid), { fcmToken: token })
      console.log('[FCM] Token saved to Firestore')

      setMsgInstance(messaging)
      setIsEnabled(true)
    } catch (err) {
      console.error('[FCM] requestPermission failed:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return { requestPermission, isEnabled, isDenied, isLoading }
}
