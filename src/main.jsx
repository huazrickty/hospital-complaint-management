import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthProvider } from './context/AuthContext.jsx'
import { initializeAdmin } from './lib/setupAdmin.js'
import { seedWards }       from './lib/setupWards.js'

// Bootstrap admin account once on first ever load
initializeAdmin().catch(err => console.warn('[setupAdmin]', err))

// Register Firebase Cloud Messaging service worker
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('/firebase-messaging-sw.js')
    .then(reg => console.log('[SW] Registered:', reg.scope))
    .catch(err => console.warn('[SW] Registration failed:', err))
}

// Seed wards collection if empty
seedWards().catch(err => console.warn('[setupWards]', err))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </StrictMode>,
)
