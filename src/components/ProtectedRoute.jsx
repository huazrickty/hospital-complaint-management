import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

// ── Loading spinner ───────────────────────────────────────────────────────
function LoadingScreen() {
  return (
    <div
      style={{
        minHeight: '100dvh',
        background: '#F8FAFB',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: '50%',
          border: '3px solid #E5E7EB',
          borderTopColor: '#0D7377',
          animation: 'spin 0.7s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  )
}

/**
 * Wraps a route requiring authentication.
 *
 * @param {string[]} allowedRoles - Array of role strings allowed (e.g. ["helpdesk", "admin"]).
 *   If omitted, any approved user can access.
 */
export default function ProtectedRoute({ children, allowedRoles }) {
  const { user, userData, loading } = useAuth()

  if (loading) return <LoadingScreen />

  if (!user) return <Navigate to="/" replace />

  if (!userData || userData.status !== 'approved') {
    return <Navigate to="/" replace />
  }

  if (allowedRoles && !allowedRoles.includes(userData.role)) {
    return <Navigate to="/" replace />
  }

  return children
}
