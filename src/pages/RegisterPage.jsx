import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, AlertCircle, CheckCircle } from 'lucide-react'
import ECGPulse from '../components/ECGPulse'
import BackButton from '../components/BackButton'
import { useAuth } from '../context/AuthContext'

function parseRegisterError(code) {
  switch (code) {
    case 'auth/email-already-in-use':
      return 'This email is already registered. Try logging in instead.'
    case 'auth/weak-password':
      return 'Password must be at least 6 characters.'
    case 'auth/invalid-email':
      return 'Invalid email address.'
    default:
      return 'Registration failed. Please try again.'
  }
}

export default function RegisterPage() {
  const navigate         = useNavigate()
  const { register }     = useAuth()

  const [displayName,  setDisplayName]  = useState('')
  const [email,        setEmail]        = useState('')
  const [password,     setPassword]     = useState('')
  const [confirmPw,    setConfirmPw]    = useState('')
  const [showPw,       setShowPw]       = useState(false)
  const [showConfirm,  setShowConfirm]  = useState(false)
  const [error,        setError]        = useState('')
  const [success,      setSuccess]      = useState(false)
  const [submitting,   setSubmitting]   = useState(false)

  const errors = {
    displayName: !displayName.trim() ? 'Full name is required' : '',
    email:       !email.trim()       ? 'Email is required' : '',
    password:    password.length < 6 && password ? 'Password must be at least 6 characters' : '',
    confirmPw:   confirmPw && confirmPw !== password ? 'Passwords do not match' : '',
  }

  async function handleSubmit(e) {
    e.preventDefault()
    if (!displayName.trim() || !email.trim() || !password || password !== confirmPw) {
      setError('Please fill in all fields correctly.')
      return
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await register(email.trim(), password, displayName.trim())
      setSuccess(true)
      setTimeout(() => navigate('/login'), 3000)
    } catch (err) {
      setError(parseRegisterError(err.code))
    } finally {
      setSubmitting(false)
    }
  }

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
        <BackButton to="/login" />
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
            Staff Registration
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#9CA3AF',
              marginTop: 4,
            }}
          >
            Request access to the management portal
          </p>
        </div>

        {/* Success state */}
        {success ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 12,
              padding: '24px 16px',
              textAlign: 'center',
            }}
          >
            <CheckCircle size={40} color="#10B981" />
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: '#111827',
              }}
            >
              Registration Successful!
            </div>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#6B7280',
                lineHeight: 1.6,
              }}
            >
              Please wait for admin approval before logging in. Redirecting to login…
            </div>
          </div>
        ) : (
          <>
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

            <form onSubmit={handleSubmit} noValidate>
              {/* Full Name */}
              <FieldRow label="Full Name" error={errors.displayName && displayName !== '' ? errors.displayName : ''}>
                <input
                  type="text"
                  className="form-input"
                  placeholder="Your full name"
                  value={displayName}
                  onChange={e => { setDisplayName(e.target.value); setError('') }}
                  disabled={submitting}
                  autoComplete="name"
                />
              </FieldRow>

              {/* Email */}
              <FieldRow label="Email" error="">
                <input
                  type="email"
                  className="form-input"
                  placeholder="Your email address"
                  value={email}
                  onChange={e => { setEmail(e.target.value); setError('') }}
                  disabled={submitting}
                  autoComplete="email"
                />
              </FieldRow>

              {/* Password */}
              <FieldRow label="Password" error={errors.password}>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPw ? 'text' : 'password'}
                    className={`form-input${errors.password ? ' error' : ''}`}
                    style={{ paddingRight: 44 }}
                    placeholder="At least 6 characters"
                    value={password}
                    onChange={e => { setPassword(e.target.value); setError('') }}
                    disabled={submitting}
                    autoComplete="new-password"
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
                  >
                    {showPw ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </FieldRow>

              {/* Confirm Password */}
              <FieldRow label="Confirm Password" error={errors.confirmPw} style={{ marginBottom: 22 }}>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showConfirm ? 'text' : 'password'}
                    className={`form-input${errors.confirmPw ? ' error' : ''}`}
                    style={{ paddingRight: 44 }}
                    placeholder="Repeat your password"
                    value={confirmPw}
                    onChange={e => { setConfirmPw(e.target.value); setError('') }}
                    disabled={submitting}
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirm(p => !p)}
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
                  >
                    {showConfirm ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </FieldRow>

              <button
                type="submit"
                disabled={submitting}
                style={{
                  width: '100%',
                  padding: '13px',
                  borderRadius: 12,
                  border: 'none',
                  cursor: submitting ? 'not-allowed' : 'pointer',
                  background: submitting
                    ? 'linear-gradient(135deg, #9CA3AF, #6B7280)'
                    : 'linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)',
                  color: '#fff',
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  boxShadow: submitting ? 'none' : '0 4px 16px rgba(13,115,119,0.28)',
                  transition: 'background 0.2s, box-shadow 0.2s, transform 0.15s',
                }}
                onMouseEnter={e => { if (!submitting) e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = '' }}
              >
                {submitting ? 'Creating account…' : 'Register'}
              </button>
            </form>

            <div
              style={{
                marginTop: 20,
                textAlign: 'center',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#6B7280',
              }}
            >
              Already have an account?{' '}
              <Link to="/login" style={{ color: '#0D7377', fontWeight: 600, textDecoration: 'none' }}>
                Login here
              </Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

// ── Small field wrapper ───────────────────────────────────────────────────
function FieldRow({ label, error, children, style }) {
  return (
    <div style={{ marginBottom: 14, ...style }}>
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
        {label}
      </label>
      {children}
      {error && (
        <p
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            marginTop: 5,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 12,
            color: '#EF4444',
          }}
        >
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  )
}
