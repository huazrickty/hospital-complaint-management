import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, Clock } from 'lucide-react'
import ECGPulse from '../components/ECGPulse'
import BackButton from '../components/BackButton'
import { useAuth } from '../context/AuthContext'
import { doc, getDoc } from 'firebase/firestore'
import { db } from '../lib/firebase'

// Map Firebase error codes to user-friendly messages
function parseAuthError(code) {
  switch (code) {
    case 'auth/user-not-found':
    case 'auth/wrong-password':
    case 'auth/invalid-credential':
      return 'Invalid email or password.'
    case 'auth/too-many-requests':
      return 'Too many login attempts. Please try again later.'
    case 'auth/user-disabled':
      return 'This account has been disabled.'
    default:
      return 'Login failed. Please try again.'
  }
}

export default function LoginPage() {
  const navigate          = useNavigate()
  const { user, userData, login } = useAuth()

  const [email,       setEmail]       = useState('')
  const [password,    setPassword]    = useState('')
  const [showPw,      setShowPw]      = useState(false)
  const [error,       setError]       = useState('')
  const [statusMsg,   setStatusMsg]   = useState('')   // pending / rejected info
  const [submitting,  setSubmitting]  = useState(false)

  // If already logged in & approved → go home
  useEffect(() => {
    if (user && userData) {
      if (userData.status === 'approved') {
        navigate('/', { replace: true })
      } else if (userData.status === 'pending') {
        setStatusMsg('pending')
      } else if (userData.status === 'rejected') {
        setStatusMsg(`rejected:${userData.rejectionReason || ''}`)
      }
    }
  }, [user, userData, navigate])

  async function handleSubmit(e) {
    e.preventDefault()
    if (!email.trim() || !password) return
    setError('')
    setStatusMsg('')
    setSubmitting(true)

    try {
      const cred = await login(email.trim(), password)

      // Fetch Firestore doc to check status
      const snap = await getDoc(doc(db, 'users', cred.user.uid))
      const data = snap.exists() ? snap.data() : null

      if (!data || data.status === 'pending') {
        setStatusMsg('pending')
      } else if (data.status === 'rejected') {
        setStatusMsg(`rejected:${data.rejectionReason || ''}`)
      } else if (data.status === 'approved') {
        navigate('/', { replace: true })
      } else {
        setStatusMsg('pending')
      }
    } catch (err) {
      setError(parseAuthError(err.code))
    } finally {
      setSubmitting(false)
    }
  }

  const isPending  = statusMsg === 'pending'
  const isRejected = statusMsg.startsWith('rejected:')
  const rejReason  = isRejected ? statusMsg.slice(9) : ''

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: '#F8FAFB',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '32px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: 'radial-gradient(circle, #0D7377 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          opacity: 0.035,
        }}
      />

      {/* Back button */}
      <div style={{ position: 'fixed', top: 16, left: 16, zIndex: 50 }}>
        <BackButton to="/" />
      </div>

      {/* Card */}
      <div
        style={{
          width: '100%',
          maxWidth: 400,
          background: '#fff',
          borderRadius: 24,
          border: '1px solid #F0F2F5',
          boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
          padding: '36px 28px 32px',
          animation: 'fadeSlideUp 0.35s ease-out both',
          position: 'relative',
          zIndex: 1,
        }}
      >
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 24 }}>
          <ECGPulse />
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '1.6rem',
              color: '#0D7377',
              letterSpacing: '-0.02em',
              marginTop: 12,
              lineHeight: 1.1,
            }}
          >
            Staff Login
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#9CA3AF',
              marginTop: 4,
            }}
          >
            Hospital Complaint Management
          </p>
        </div>

        {/* Pending notice */}
        {isPending && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 10,
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              marginBottom: 18,
            }}
          >
            <Clock size={16} color="#F59E0B" style={{ flexShrink: 0, marginTop: 1 }} />
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#92400E',
                lineHeight: 1.5,
              }}
            >
              Your account is <strong>pending approval</strong> by an administrator. You will be notified once approved.
            </div>
          </div>
        )}

        {/* Rejected notice */}
        {isRejected && (
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 10,
              padding: '12px 14px',
              borderRadius: 10,
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              marginBottom: 18,
            }}
          >
            <AlertCircle size={16} color="#EF4444" style={{ flexShrink: 0, marginTop: 1 }} />
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#7F1D1D',
                lineHeight: 1.5,
              }}
            >
              Your registration was <strong>rejected</strong>.
              {rejReason && <> Reason: {rejReason}</>}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 14px',
              borderRadius: 10,
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              marginBottom: 18,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#DC2626',
            }}
          >
            <AlertCircle size={14} color="#DC2626" style={{ flexShrink: 0 }} />
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} noValidate>
          {/* Email */}
          <div style={{ marginBottom: 14 }}>
            <label
              style={{
                display: 'block',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#6B7280',
                marginBottom: 6,
              }}
            >
              Email
            </label>
            <input
              type="email"
              className="form-input"
              placeholder="Enter your email"
              value={email}
              onChange={e => { setEmail(e.target.value); setError('') }}
              disabled={submitting}
              autoComplete="email"
            />
          </div>

          {/* Password */}
          <div style={{ marginBottom: 22 }}>
            <label
              style={{
                display: 'block',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#6B7280',
                marginBottom: 6,
              }}
            >
              Password
            </label>
            <div style={{ position: 'relative' }}>
              <input
                type={showPw ? 'text' : 'password'}
                className="form-input"
                style={{ paddingRight: 44 }}
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError('') }}
                disabled={submitting}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPw(p => !p)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  border: 'none',
                  background: 'none',
                  cursor: 'pointer',
                  padding: 4,
                  display: 'flex',
                  color: '#9CA3AF',
                }}
                aria-label={showPw ? 'Hide password' : 'Show password'}
              >
                {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={submitting || !email.trim() || !password}
            style={{
              width: '100%',
              padding: '13px',
              borderRadius: 12,
              border: 'none',
              cursor: (submitting || !email.trim() || !password) ? 'not-allowed' : 'pointer',
              background: (submitting || !email.trim() || !password)
                ? 'linear-gradient(135deg, #9CA3AF, #6B7280)'
                : 'linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)',
              color: '#fff',
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 14,
              boxShadow: (submitting || !email.trim() || !password) ? 'none' : '0 4px 16px rgba(13,115,119,0.28)',
              transition: 'background 0.2s, box-shadow 0.2s, transform 0.15s',
            }}
            onMouseEnter={e => { if (!submitting) e.currentTarget.style.transform = 'translateY(-1px)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = '' }}
          >
            {submitting ? 'Logging in…' : 'Login'}
          </button>
        </form>

        {/* Register link */}
        <div
          style={{
            marginTop: 20,
            textAlign: 'center',
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: '#6B7280',
          }}
        >
          Don't have an account?{' '}
          <Link
            to="/register"
            style={{
              color: '#0D7377',
              fontWeight: 600,
              textDecoration: 'none',
            }}
          >
            Register here
          </Link>
        </div>
      </div>
    </div>
  )
}
