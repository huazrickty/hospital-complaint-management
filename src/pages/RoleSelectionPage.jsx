import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ClipboardPlus, Headset, Wrench, ChevronRight,
  Building2, X, Check, Search, LogIn, Shield, LogOut, User,
} from 'lucide-react'
import { db } from '../lib/firebase'
import { collection, query, where, onSnapshot } from 'firebase/firestore'
import { useAuth } from '../context/AuthContext'
import ECGPulse from '../components/ECGPulse'

// ── Malaysian government hospitals ───────────────────────────────────────────
const OTHER_HOSPITALS = [
  { name: 'Hospital Kuala Lumpur',             abbr: 'HKL'    },
  { name: 'Hospital Pulau Pinang',             abbr: 'HPP'    },
  { name: 'Hospital Sultanah Aminah',          abbr: 'HSA'    },
  { name: 'Hospital Raja Perempuan Zainab II', abbr: 'HRPZ II'},
  { name: 'Hospital Umum Sarawak',             abbr: 'HUS'    },
  { name: 'Hospital Queen Elizabeth',          abbr: 'HQE'    },
  { name: 'Hospital Tengku Ampuan Rahimah',    abbr: 'HTAR'   },
  { name: 'Hospital Sultanah Nur Zahirah',     abbr: 'HSNZ'   },
  { name: 'Hospital Raja Permaisuri Bainun',   abbr: 'HRPB'   },
  { name: 'Hospital Tengku Ampuan Afzan',      abbr: 'HTAA'   },
  { name: 'Hospital Seri Manjung',             abbr: 'HSM'    },
  { name: "Hospital Tuanku Ja'afar",           abbr: 'HTJ'    },
  { name: 'Hospital Melaka',                   abbr: 'HM'     },
  { name: 'Hospital Sultan Haji Ahmad Shah',   abbr: 'HSHAS'  },
  { name: 'Hospital Duchess of Kent',          abbr: 'HDOK'   },
  { name: 'Hospital Sultanah Fatimah',         abbr: 'HSF'    },
  { name: 'Hospital Sultan Abdul Halim',       abbr: 'HSAH'   },
  { name: 'Hospital Taiping',                  abbr: 'HTP'    },
  { name: 'Hospital Sungai Buloh',             abbr: 'HSGB'   },
  { name: 'Hospital Selayang',                 abbr: 'HS'     },
  { name: 'Hospital Putrajaya',                abbr: 'HPJ'    },
  { name: 'Hospital Canselor Tuanku Muhriz',   abbr: 'HCTM'   },
]

// ── Notification badge ────────────────────────────────────────────────────
function NotificationBadge({ count }) {
  if (!count) return null
  return (
    <div
      style={{
        position: 'absolute',
        top: -8,
        right: -8,
        minWidth: 22,
        height: 22,
        borderRadius: 11,
        background: '#EF4444',
        color: '#fff',
        fontSize: 11,
        fontWeight: 700,
        fontFamily: "'Plus Jakarta Sans', sans-serif",
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: 5,
        boxShadow: '0 1px 4px rgba(239,68,68,0.45)',
        zIndex: 10,
        animation: 'pulseDot 2.4s ease-in-out infinite',
      }}
    >
      {count > 99 ? '99+' : count}
    </div>
  )
}

// ── Management card (always link-based — auth protects the routes) ────────
function ManagementCard({ to, icon: Icon, title, subtitle, badge, statusDot, statusText }) {
  return (
    <Link to={to} style={{ display: 'block' }}>
      <div
        style={{
          position: 'relative',
          padding: '20px',
          borderRadius: 16,
          background: '#fff',
          border: '1px solid #E5E7EB',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
          cursor: 'pointer',
          height: '100%',
        }}
        onMouseEnter={e => {
          e.currentTarget.style.transform    = 'translateY(-2px) scale(1.02)'
          e.currentTarget.style.boxShadow    = '0 8px 24px rgba(13,115,119,0.12)'
          e.currentTarget.style.borderColor  = 'rgba(13,115,119,0.3)'
        }}
        onMouseLeave={e => {
          e.currentTarget.style.transform   = ''
          e.currentTarget.style.boxShadow   = '0 1px 4px rgba(0,0,0,0.06)'
          e.currentTarget.style.borderColor = '#E5E7EB'
        }}
      >
        <NotificationBadge count={badge} />

        <div
          style={{
            width: 48, height: 48, borderRadius: 12,
            background: 'rgba(13,115,119,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 12,
          }}
        >
          <Icon size={22} color="#0D7377" strokeWidth={1.75} />
        </div>

        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#111827', lineHeight: 1.3 }}>
          {title}
        </div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#6B7280', marginTop: 3 }}>
          {subtitle}
        </div>

        {badge > 0 && (
          <div
            style={{
              marginTop: 12,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              background: `${statusDot}18`,
              borderRadius: 99,
              paddingInline: 8,
              paddingBlock: 3,
            }}
          >
            <div style={{ width: 6, height: 6, borderRadius: 3, background: statusDot }} />
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, fontWeight: 600, color: statusDot }}>
              {badge} {statusText}
            </span>
          </div>
        )}
      </div>
    </Link>
  )
}

// ── Main page ─────────────────────────────────────────────────────────────
export default function RoleSelectionPage() {
  const { user, userData, logout } = useAuth()

  const [pendingCount,    setPendingCount]    = useState(0)
  const [inProgressCount, setInProgressCount] = useState(0)
  const [showHospitalModal, setShowHospitalModal] = useState(false)

  useEffect(() => {
    const q1     = query(collection(db, 'complaints'), where('status', '==', 'Pending'))
    const unsub1 = onSnapshot(q1, snap => setPendingCount(snap.size))

    const q2     = query(collection(db, 'complaints'), where('status', '==', 'In Progress'))
    const unsub2 = onSnapshot(q2, snap => setInProgressCount(snap.size))

    return () => { unsub1(); unsub2() }
  }, [])

  // Derived auth state
  const isApproved    = !!user && userData?.status === 'approved'
  const role          = userData?.role   // 'helpdesk' | 'biomed' | 'admin' | ''
  const showHelpdesk  = isApproved && (role === 'helpdesk' || role === 'admin')
  const showBiomed    = isApproved && (role === 'biomed'   || role === 'admin')
  const showAdmin     = isApproved && role === 'admin'
  const showMgmt      = showHelpdesk || showBiomed || showAdmin

  return (
    <div
      style={{
        minHeight: '100dvh',
        background: '#F8FAFB',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '48px 16px',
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

      {/* ── Top-right: hospital selector (logged out) OR user + logout (logged in) */}
      {isApproved ? (
        <div
          style={{
            position: 'fixed',
            top: 12,
            right: 12,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            zIndex: 50,
          }}
        >
          {/* User name pill */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 12px',
              borderRadius: 10,
              background: '#fff',
              border: '1px solid #E5E7EB',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: '#374151',
              maxWidth: 140,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            <User size={12} color="#0D7377" />
            {userData?.displayName || userData?.email}
          </div>

          {/* Logout button */}
          <button
            onClick={logout}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 5,
              padding: '6px 12px',
              borderRadius: 10,
              background: '#FEF2F2',
              border: '1px solid #FECACA',
              cursor: 'pointer',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              fontWeight: 600,
              color: '#DC2626',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = '#FEE2E2' }}
            onMouseLeave={e => { e.currentTarget.style.background = '#FEF2F2' }}
          >
            <LogOut size={12} />
            Logout
          </button>
        </div>
      ) : (
        <button
          onClick={() => setShowHospitalModal(true)}
          style={{
            position: 'fixed',
            top: 16,
            right: 16,
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '8px 14px',
            borderRadius: 10,
            background: '#fff',
            border: '1px solid #E5E7EB',
            boxShadow: '0 1px 4px rgba(0,0,0,0.08)',
            cursor: 'pointer',
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            fontWeight: 700,
            fontSize: 13,
            color: '#0D7377',
            transition: 'box-shadow 0.15s ease, border-color 0.15s ease',
            zIndex: 50,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.boxShadow  = '0 4px 12px rgba(13,115,119,0.15)'
            e.currentTarget.style.borderColor = 'rgba(13,115,119,0.35)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.boxShadow  = '0 1px 4px rgba(0,0,0,0.08)'
            e.currentTarget.style.borderColor = '#E5E7EB'
          }}
        >
          <Building2 size={15} strokeWidth={2} />
          HSB
        </button>
      )}

      {/* ── Page content ──────────────────────────────────────────────────── */}
      <div
        style={{
          width: '100%',
          maxWidth: 440,
          animation: 'fadeSlideUp 0.4s ease-out both',
        }}
      >
        {/* Logo + Title */}
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <ECGPulse />
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '2.5rem',
              color: '#0D7377',
              lineHeight: 1.1,
              marginTop: 12,
              letterSpacing: '-0.02em',
            }}
          >
            Hospital
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: '1.05rem',
              color: '#6B7280',
              letterSpacing: '0.12em',
              marginTop: 4,
              textTransform: 'uppercase',
            }}
          >
            Complaint Management
          </p>
        </div>

        {/* Nurse CTA — always visible */}
        <Link to="/nurse" style={{ display: 'block', marginBottom: 20 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '20px 22px',
              borderRadius: 18,
              background: 'linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)',
              boxShadow: '0 8px 32px rgba(13,115,119,0.30), 0 2px 8px rgba(13,115,119,0.18)',
              color: '#fff',
              cursor: 'pointer',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.015)'
              e.currentTarget.style.boxShadow = '0 12px 40px rgba(13,115,119,0.40)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow = '0 8px 32px rgba(13,115,119,0.30), 0 2px 8px rgba(13,115,119,0.18)'
            }}
          >
            <div
              style={{
                flexShrink: 0, width: 56, height: 56, borderRadius: 14,
                background: 'rgba(255,255,255,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <ClipboardPlus size={28} strokeWidth={1.75} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 18, lineHeight: 1.2 }}>
                Nurse / Ward Staff
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: 'rgba(255,255,255,0.78)', marginTop: 2 }}>
                Submit Equipment Complaint
              </div>
            </div>
            <ChevronRight size={20} color="rgba(255,255,255,0.65)" />
          </div>
        </Link>

        {/* ── Management section — only when approved staff is logged in ─── */}
        {showMgmt && (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 16 }}>
              <div style={{ flex: 1, height: 1, background: '#D1D5DB' }} />
              <span
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  fontWeight: 600,
                  color: '#9CA3AF',
                  letterSpacing: '0.12em',
                  textTransform: 'uppercase',
                }}
              >
                Management
              </span>
              <div style={{ flex: 1, height: 1, background: '#D1D5DB' }} />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {showHelpdesk && (
                <ManagementCard
                  to="/helpdesk"
                  icon={Headset}
                  title="Helpdesk Staff"
                  subtitle="Review & assign complaints"
                  badge={pendingCount}
                  statusDot="#F59E0B"
                  statusText="pending"
                />
              )}
              {showBiomed && (
                <ManagementCard
                  to="/biomed"
                  icon={Wrench}
                  title="Biomedical Engineer"
                  subtitle="Fix & close complaints"
                  badge={inProgressCount}
                  statusDot="#3B82F6"
                  statusText="in progress"
                />
              )}
              {showAdmin && (
                <ManagementCard
                  to="/admin"
                  icon={Shield}
                  title="Admin Dashboard"
                  subtitle="Manage users & settings"
                />
              )}
            </div>
          </>
        )}

        {/* ── Check Complaint Status — always visible ───────────────────── */}
        <div style={{ marginTop: 20 }}>
          <div style={{ height: 1, background: '#E5E7EB', marginBottom: 16 }} />
          <Link to="/feedback" style={{ display: 'block' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: '18px 20px',
                borderRadius: 16,
                background: '#fff',
                border: '1px solid #E5E7EB',
                boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                cursor: 'pointer',
                transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.transform    = 'translateY(-2px)'
                e.currentTarget.style.boxShadow    = '0 8px 24px rgba(13,115,119,0.10)'
                e.currentTarget.style.borderColor  = 'rgba(13,115,119,0.25)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform   = ''
                e.currentTarget.style.boxShadow   = '0 1px 4px rgba(0,0,0,0.06)'
                e.currentTarget.style.borderColor = '#E5E7EB'
              }}
            >
              <div
                style={{
                  flexShrink: 0, width: 44, height: 44, borderRadius: 12,
                  background: 'rgba(13,115,119,0.07)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}
              >
                <Search size={20} color="#0D7377" strokeWidth={1.75} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#111827', lineHeight: 1.3 }}>
                  Check Complaint Status
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                  Search by asset number or ward
                </div>
              </div>
              <ChevronRight size={16} color="#9CA3AF" />
            </div>
          </Link>
        </div>

        {/* ── Staff Login — only when NOT logged in ─────────────────────── */}
        {!isApproved && (
          <div style={{ marginTop: 12 }}>
            <Link to="/login" style={{ display: 'block' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 16,
                  padding: '18px 20px',
                  borderRadius: 16,
                  background: 'transparent',
                  border: '1.5px dashed #D1D5DB',
                  cursor: 'pointer',
                  transition: 'border-color 0.15s ease, background 0.15s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.borderColor = '#0D7377'
                  e.currentTarget.style.background  = 'rgba(13,115,119,0.03)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.borderColor = '#D1D5DB'
                  e.currentTarget.style.background  = 'transparent'
                }}
              >
                <div
                  style={{
                    flexShrink: 0, width: 44, height: 44, borderRadius: 12,
                    background: 'rgba(13,115,119,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                  }}
                >
                  <LogIn size={20} color="#0D7377" strokeWidth={1.75} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 14, color: '#111827', lineHeight: 1.3 }}>
                    Staff Login
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                    Helpdesk, Engineer &amp; Admin access
                  </div>
                </div>
                <ChevronRight size={16} color="#9CA3AF" />
              </div>
            </Link>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer
        style={{
          marginTop: 40,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          color: '#9CA3AF',
          letterSpacing: '0.03em',
          animation: 'fadeSlideUp 0.4s 0.2s ease-out both',
        }}
      >
        © 2026 Hospital Complaint Management
      </footer>

      {/* ══ Hospital Selector Modal ══════════════════════════════════════════ */}
      {showHospitalModal && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.45)',
            backdropFilter: 'blur(3px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '16px',
            zIndex: 100,
          }}
          onClick={() => setShowHospitalModal(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: 420,
              maxHeight: '80dvh',
              borderRadius: 20,
              background: '#fff',
              boxShadow: '0 24px 80px rgba(0,0,0,0.20)',
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
            onClick={e => e.stopPropagation()}
          >
            {/* Header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '20px 20px 16px',
                borderBottom: '1px solid #F3F4F6',
              }}
            >
              <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#111827' }}>
                Select Hospital
              </span>
              <button
                onClick={() => setShowHospitalModal(false)}
                style={{
                  width: 30, height: 30, borderRadius: 8,
                  border: '1px solid #E5E7EB',
                  background: '#F9FAFB',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <X size={14} color="#6B7280" />
              </button>
            </div>

            {/* Scrollable list */}
            <div style={{ overflowY: 'auto', padding: '12px 16px 16px' }}>
              {/* Active hospital */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'rgba(13,115,119,0.06)',
                  border: '1px solid rgba(13,115,119,0.18)',
                  cursor: 'pointer',
                  marginBottom: 10,
                }}
              >
                <div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 13, color: '#0D7377' }}>
                    Hospital Sultanah Bahiyah II
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#0D7377', opacity: 0.75, marginTop: 1 }}>
                    HSB
                  </div>
                </div>
                <div
                  style={{
                    width: 22, height: 22, borderRadius: 11,
                    background: '#0D7377',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Check size={13} color="#fff" strokeWidth={2.5} />
                </div>
              </div>

              {/* Divider */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
                <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: '#9CA3AF', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                  Other hospitals
                </span>
                <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
              </div>

              {/* Unavailable hospitals */}
              {OTHER_HOSPITALS.map(h => (
                <div
                  key={h.abbr}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 10,
                    opacity: 0.4,
                    cursor: 'not-allowed',
                    marginBottom: 2,
                  }}
                >
                  <div>
                    <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: 13, color: '#374151' }}>
                      {h.name}
                    </span>
                    <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#9CA3AF', marginLeft: 6 }}>
                      ({h.abbr})
                    </span>
                  </div>
                  <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 11, color: '#9CA3AF', fontStyle: 'italic' }}>
                    Not available
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
