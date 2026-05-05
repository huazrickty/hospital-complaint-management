import { useState, useEffect, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { MapPin, Tag, Clock, Wrench, Bell, X, LogOut, User } from 'lucide-react'
import BackButton from '../components/BackButton'
import { db } from '../lib/firebase'
import { collection, query, onSnapshot, orderBy, where } from 'firebase/firestore'
import { useNotifications } from '../hooks/useNotifications'
import { useAuth } from '../context/AuthContext'

// ── Status config ─────────────────────────────────────────────────────────
const STATUS = {
  Pending:       { color: '#F59E0B', bg: '#FEF3C7', accent: '#F59E0B' },
  'In Progress': { color: '#3B82F6', bg: '#DBEAFE', accent: '#3B82F6' },
  Completed:     { color: '#10B981', bg: '#D1FAE5', accent: '#10B981' },
}

const TABS = ['Pending', 'In Progress', 'Completed']

const TAB_COLOR = {
  Pending:       '#F59E0B',
  'In Progress': '#3B82F6',
  Completed:     '#10B981',
}

// ── Date formatter ────────────────────────────────────────────────────────
function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
  const day   = String(d.getDate()).padStart(2, '0')
  const month = MONTHS[d.getMonth()]
  const year  = d.getFullYear()
  let   h     = d.getHours()
  const m     = String(d.getMinutes()).padStart(2, '0')
  const ampm  = h >= 12 ? 'PM' : 'AM'
  h = h % 12 || 12
  return `${day} ${month} ${year}, ${h}:${m} ${ampm}`
}

// ── Status badge ──────────────────────────────────────────────────────────
function StatusBadge({ status }) {
  const cfg = STATUS[status] || { color: '#6B7280', bg: '#F3F4F6' }
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        paddingInline: 8,
        paddingBlock: 3,
        borderRadius: 99,
        background: cfg.bg,
        color: cfg.color,
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: 11,
        whiteSpace: 'nowrap',
        flexShrink: 0,
      }}
    >
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color, flexShrink: 0 }} />
      {status}
    </span>
  )
}

// ── Complaint card ────────────────────────────────────────────────────────
function ComplaintCard({ complaint, onClick }) {
  const accentColor = (STATUS[complaint.status] || {}).accent || '#9CA3AF'

  return (
    <div
      onClick={onClick}
      style={{
        display: 'flex',
        borderRadius: 16,
        background: '#fff',
        border: '1px solid #F0F2F5',
        boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        cursor: 'pointer',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease, border-color 0.15s ease',
        marginBottom: 12,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform   = 'translateY(-2px)'
        e.currentTarget.style.boxShadow   = '0 8px 24px rgba(0,0,0,0.10)'
        e.currentTarget.style.borderColor = 'rgba(59,130,246,0.20)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform   = ''
        e.currentTarget.style.boxShadow   = '0 1px 6px rgba(0,0,0,0.06)'
        e.currentTarget.style.borderColor = '#F0F2F5'
      }}
    >
      {/* Left accent bar */}
      <div style={{ width: 4, background: accentColor, flexShrink: 0 }} />

      {/* Content */}
      <div style={{ flex: 1, padding: '14px 16px', minWidth: 0 }}>
        {/* Row 1: ID + status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
            marginBottom: 9,
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: '#111827',
              letterSpacing: '0.01em',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {complaint.complaintId}
          </span>
          <StatusBadge status={complaint.status} />
        </div>

        {/* Row 2: Ward + Asset */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 14,
            marginBottom: 9,
            flexWrap: 'wrap',
          }}
        >
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: '#374151',
            }}
          >
            <MapPin size={12} color="#6B7280" strokeWidth={2} />
            {complaint.ward}
          </span>
          <span
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 4,
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 12,
              color: '#374151',
            }}
          >
            <Tag size={12} color="#6B7280" strokeWidth={2} />
            {complaint.assetNumber}
          </span>
        </div>

        {/* Row 3: Date (updatedAt) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 4,
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 11,
            color: '#9CA3AF',
          }}
        >
          <Clock size={11} color="#9CA3AF" strokeWidth={2} />
          {formatDate(complaint.updatedAt)}
        </div>

        {/* Pending indicator */}
        {complaint.status === 'Pending' && (
          <div
            style={{
              marginTop: 8,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 4,
              paddingInline: 8,
              paddingBlock: 3,
              borderRadius: 99,
              background: '#FFFBEB',
              border: '1px solid #FDE68A',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 11,
              color: '#92400E',
              fontWeight: 500,
            }}
          >
            Awaiting Work Order
          </div>
        )}
      </div>
    </div>
  )
}

// ── Notification banner ───────────────────────────────────────────────────
function NotificationBanner({ onEnable, isDenied, isLoading }) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 10,
      background: '#EFF6FF',
      border: '1px solid #BFDBFE',
      borderRadius: 12,
      padding: '10px 14px',
      marginBottom: 16,
    }}>
      <Bell size={16} color="#3B82F6" style={{ flexShrink: 0 }} />
      <span style={{ flex: 1, fontSize: 13, color: '#1D4ED8', fontFamily: "'DM Sans', sans-serif" }}>
        {isDenied
          ? 'Notifications blocked — enable in browser settings.'
          : 'Enable notifications to get alerts for new work orders.'}
      </span>
      {!isDenied && (
        <button
          onClick={onEnable}
          disabled={isLoading}
          style={{
            background: '#3B82F6',
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '5px 12px',
            fontSize: 12,
            fontWeight: 600,
            cursor: isLoading ? 'wait' : 'pointer',
            fontFamily: 'inherit',
            flexShrink: 0,
          }}
        >
          {isLoading ? 'Enabling…' : 'Enable'}
        </button>
      )}
      <button
        onClick={() => setDismissed(true)}
        style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, color: '#93C5FD', flexShrink: 0 }}
      >
        <X size={14} />
      </button>
    </div>
  )
}

// ── Foreground toast ──────────────────────────────────────────────────────
function ForegroundToast({ toast, onDismiss }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onDismiss, 5000)
    return () => clearTimeout(t)
  }, [toast, onDismiss])

  if (!toast) return null
  return (
    <div style={{
      position: 'fixed',
      top: 16,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 9999,
      maxWidth: 360,
      width: 'calc(100% - 32px)',
      background: '#111827',
      color: '#fff',
      borderRadius: 12,
      padding: '12px 16px',
      boxShadow: '0 8px 24px rgba(0,0,0,0.25)',
      display: 'flex',
      alignItems: 'flex-start',
      gap: 10,
    }}>
      <Bell size={16} style={{ flexShrink: 0, marginTop: 2 }} color="#60A5FA" />
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 2, fontFamily: "'DM Sans', sans-serif" }}>
          {toast.title}
        </div>
        <div style={{ fontSize: 12, color: '#D1D5DB', fontFamily: "'DM Sans', sans-serif" }}>
          {toast.body}
        </div>
      </div>
      <button
        onClick={onDismiss}
        style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#6B7280', padding: 0, flexShrink: 0 }}
      >
        <X size={14} />
      </button>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function BiomedDashboard() {
  const navigate = useNavigate()
  const { userData, logout } = useAuth()

  const [complaints, setComplaints] = useState([])
  const [activeTab,  setActiveTab]  = useState('In Progress')
  const [loaded,     setLoaded]     = useState(false)
  const [toast,      setToast]      = useState(null)

  function handleLogout() {
    navigate('/')
    logout()
  }

  const handleForegroundMessage = useCallback((payload) => {
    setToast({
      title: payload.notification?.title || 'Work Order',
      body:  payload.notification?.body  || '',
    })
  }, [])

  const { requestPermission, isEnabled, isDenied, isLoading } = useNotifications({
    onForegroundMessage: handleForegroundMessage,
  })

  useEffect(() => {
    const q = query(
      collection(db, 'complaints'),
      where('status', 'in', ['Pending', 'In Progress', 'Completed']),
      orderBy('updatedAt', 'desc'),
    )
    const unsub = onSnapshot(q, snap => {
      setComplaints(snap.docs.map(d => ({ _id: d.id, ...d.data() })))
      setLoaded(true)
    })
    return unsub
  }, [])

  const filtered = complaints.filter(c => c.status === activeTab)

  return (
    <div style={{ minHeight: '100dvh', background: '#F8FAFB', paddingBottom: 48 }}>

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

      <div
        style={{
          maxWidth: 640,
          margin: '0 auto',
          padding: '20px 16px',
          position: 'relative',
          zIndex: 1,
          animation: 'fadeSlideUp 0.35s ease-out both',
        }}
      >
        {/* Foreground notification toast */}
        <ForegroundToast toast={toast} onDismiss={() => setToast(null)} />

        {/* Nav row */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <BackButton to="/" />
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: 5,
              padding: '6px 10px', borderRadius: 10,
              background: '#fff', border: '1px solid #E5E7EB',
              fontFamily: "'DM Sans', sans-serif", fontSize: 12, fontWeight: 600, color: '#374151',
              maxWidth: 130, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            }}>
              <User size={12} color="#0D7377" />
              {userData?.displayName || userData?.email}
            </div>
            <button
              onClick={handleLogout}
              style={{
                display: 'flex', alignItems: 'center', gap: 5,
                padding: '6px 10px', borderRadius: 10,
                background: '#FEF2F2', border: '1px solid #FECACA',
                cursor: 'pointer', fontFamily: "'DM Sans', sans-serif",
                fontSize: 12, fontWeight: 600, color: '#DC2626',
              }}
            >
              <LogOut size={12} />
              Logout
            </button>
          </div>
        </div>

        {/* Header */}
        <div style={{ marginBottom: 24 }}>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '1.65rem',
              color: '#111827',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
            }}
          >
            Biomedical Engineer
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#6B7280',
              marginTop: 4,
            }}
          >
            Fix and close assigned work orders
          </p>
        </div>

        {/* Notification banner */}
        {!isEnabled && (
          <NotificationBanner
            onEnable={requestPermission}
            isDenied={isDenied}
            isLoading={isLoading}
          />
        )}

        {/* Filter tabs */}
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 20,
          }}
        >
          {TABS.map(tab => {
            const active = activeTab === tab
            const color  = TAB_COLOR[tab]
            const count  = complaints.filter(c => c.status === tab).length
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 16px',
                  borderRadius: 99,
                  border: 'none',
                  cursor: 'pointer',
                  background: active ? color : '#F3F4F6',
                  color: active ? '#fff' : '#6B7280',
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 600,
                  fontSize: 13,
                  transition: 'background 0.15s, color 0.15s',
                  whiteSpace: 'nowrap',
                }}
              >
                {tab}
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minWidth: 20,
                    height: 18,
                    paddingInline: 5,
                    borderRadius: 99,
                    fontSize: 11,
                    fontWeight: 700,
                    background: active ? 'rgba(255,255,255,0.25)' : '#E5E7EB',
                    color: active ? '#fff' : '#374151',
                  }}
                >
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* List */}
        {!loaded ? (
          [1, 2, 3].map(i => (
            <div key={i} style={{
              height: 94, borderRadius: 16,
              background: '#fff', border: '1px solid #F0F2F5',
              marginBottom: 12, opacity: 0.55,
            }} />
          ))
        ) : filtered.length === 0 ? (
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 12,
              padding: '64px 16px',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 14,
              color: '#9CA3AF',
            }}
          >
            <Wrench size={32} color="#D1D5DB" strokeWidth={1.5} />
            No work orders
          </div>
        ) : (
          filtered.map(c => (
            <ComplaintCard
              key={c._id}
              complaint={c}
              onClick={() => navigate(`/biomed/${c._id}`)}
            />
          ))
        )}
      </div>
    </div>
  )
}
