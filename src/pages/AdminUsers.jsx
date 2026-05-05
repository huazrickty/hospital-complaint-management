import { useEffect, useState } from 'react'
import { collection, onSnapshot, query, orderBy, doc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../lib/firebase'
import BackButton from '../components/BackButton'
import {
  Clock, CheckCircle, XCircle, ChevronDown,
  User, Stethoscope, Wrench, ShieldCheck,
} from 'lucide-react'

const TABS = [
  { key: 'pending',  label: 'Pending',  icon: Clock,        color: '#F59E0B' },
  { key: 'approved', label: 'Approved', icon: CheckCircle,  color: '#10B981' },
  { key: 'rejected', label: 'Rejected', icon: XCircle,      color: '#EF4444' },
]

const ROLES = [
  { value: 'helpdesk', label: 'Helpdesk',   icon: Stethoscope },
  { value: 'biomed',   label: 'Biomed',     icon: Wrench      },
  { value: 'admin',    label: 'Admin',      icon: ShieldCheck  },
]

const ROLE_COLORS = {
  helpdesk: { bg: '#EFF6FF', color: '#3B82F6' },
  biomed:   { bg: '#F5F3FF', color: '#8B5CF6' },
  admin:    { bg: '#FEF3C7', color: '#D97706' },
  '':       { bg: '#F3F4F6', color: '#6B7280' },
}

function formatDate(ts) {
  if (!ts) return '—'
  const d = ts.toDate ? ts.toDate() : new Date(ts)
  return d.toLocaleDateString('en-MY', { day: 'numeric', month: 'short', year: 'numeric' })
}

function RoleSelect({ uid, currentRole, disabled }) {
  const [open, setOpen]     = useState(false)
  const [saving, setSaving] = useState(false)
  const col = ROLE_COLORS[currentRole] || ROLE_COLORS['']
  const chosen = ROLES.find(r => r.value === currentRole)

  async function pick(role) {
    if (role === currentRole) { setOpen(false); return }
    setSaving(true)
    setOpen(false)
    try {
      await updateDoc(doc(db, 'users', uid), {
        role,
        updatedAt: serverTimestamp(),
      })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div style={{ position: 'relative' }}>
      <button
        onClick={() => !disabled && setOpen(o => !o)}
        disabled={disabled || saving}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: col.bg,
          color: col.color,
          border: 'none',
          borderRadius: 8,
          padding: '5px 10px',
          fontSize: 12,
          fontWeight: 600,
          cursor: disabled ? 'default' : 'pointer',
          fontFamily: "'DM Sans', sans-serif",
          opacity: saving ? 0.6 : 1,
        }}
      >
        {chosen ? <chosen.icon size={13} /> : <User size={13} />}
        {saving ? 'Saving…' : (chosen?.label || 'No role')}
        {!disabled && <ChevronDown size={12} />}
      </button>
      {open && (
        <>
          <div
            onClick={() => setOpen(false)}
            style={{ position: 'fixed', inset: 0, zIndex: 40 }}
          />
          <div style={{
            position: 'absolute',
            top: 'calc(100% + 4px)',
            left: 0,
            background: '#fff',
            borderRadius: 10,
            border: '1px solid #E5E7EB',
            boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
            zIndex: 50,
            minWidth: 140,
            overflow: 'hidden',
          }}>
            {ROLES.map(({ value, label, icon: Icon }) => {
              const c = ROLE_COLORS[value]
              return (
                <button
                  key={value}
                  onClick={() => pick(value)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    width: '100%',
                    padding: '10px 14px',
                    border: 'none',
                    background: value === currentRole ? '#F9FAFB' : '#fff',
                    color: c.color,
                    fontSize: 13,
                    fontWeight: 600,
                    cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif",
                    textAlign: 'left',
                  }}
                >
                  <Icon size={14} />
                  {label}
                  {value === currentRole && (
                    <CheckCircle size={12} style={{ marginLeft: 'auto' }} />
                  )}
                </button>
              )
            })}
          </div>
        </>
      )}
    </div>
  )
}

function UserCard({ user, tab }) {
  const [acting, setActing] = useState(false)

  async function setStatus(status, extra = {}) {
    setActing(true)
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        status,
        updatedAt: serverTimestamp(),
        ...extra,
      })
    } finally {
      setActing(false)
    }
  }

  return (
    <div style={{
      background: '#fff',
      borderRadius: 14,
      border: '1px solid #E5E7EB',
      padding: '16px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}>
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: '#111827', marginBottom: 2 }}>
            {user.displayName || '—'}
          </div>
          <div style={{
            fontSize: 12,
            color: '#6B7280',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}>
            {user.email}
          </div>
          <div style={{ fontSize: 11, color: '#9CA3AF', marginTop: 4 }}>
            Registered {formatDate(user.createdAt)}
          </div>
        </div>
        <RoleSelect uid={user.uid} currentRole={user.role} disabled={tab === 'pending'} />
      </div>

      {/* Rejection reason (rejected tab) */}
      {tab === 'rejected' && user.rejectionReason && (
        <div style={{
          background: '#FEF2F2',
          borderRadius: 8,
          padding: '8px 12px',
          fontSize: 12,
          color: '#B91C1C',
        }}>
          <span style={{ fontWeight: 600 }}>Reason: </span>
          {user.rejectionReason}
        </div>
      )}

      {/* Action buttons */}
      {tab === 'pending' && (
        <PendingActions uid={user.uid} acting={acting} onAction={setStatus} />
      )}
      {tab === 'approved' && (
        <div style={{ display: 'flex', gap: 8 }}>
          <ActionBtn
            label="Revoke"
            disabled={acting}
            onClick={() => setStatus('rejected', { rejectionReason: 'Access revoked by admin.' })}
            variant="danger"
          />
        </div>
      )}
      {tab === 'rejected' && (
        <div style={{ display: 'flex', gap: 8 }}>
          <ActionBtn
            label="Re-approve"
            disabled={acting}
            onClick={() => setStatus('approved')}
            variant="success"
          />
        </div>
      )}
    </div>
  )
}

function PendingActions({ uid, acting, onAction }) {
  const [rejectOpen,  setRejectOpen]  = useState(false)
  const [reason, setReason]           = useState('')
  const [roleForApprove, setRole]     = useState('')
  const [roleOpen, setRoleOpen]       = useState(false)

  async function approve() {
    if (!roleForApprove) { setRoleOpen(true); return }
    await onAction('approved', { role: roleForApprove })
  }

  async function reject() {
    await onAction('rejected', { rejectionReason: reason.trim() || 'Access denied.' })
    setRejectOpen(false)
  }

  const chosenRole = ROLES.find(r => r.value === roleForApprove)
  const col = ROLE_COLORS[roleForApprove] || ROLE_COLORS['']

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      {/* Role picker for approval */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        <span style={{ fontSize: 12, color: '#6B7280', fontWeight: 600 }}>Assign role:</span>
        <div style={{ display: 'flex', gap: 6 }}>
          {ROLES.map(({ value, label, icon: Icon }) => {
            const c = ROLE_COLORS[value]
            const selected = roleForApprove === value
            return (
              <button
                key={value}
                onClick={() => setRole(v => v === value ? '' : value)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  padding: '5px 10px',
                  borderRadius: 8,
                  border: selected ? `2px solid ${c.color}` : '2px solid #E5E7EB',
                  background: selected ? c.bg : '#F9FAFB',
                  color: selected ? c.color : '#6B7280',
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: 'pointer',
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <Icon size={12} />
                {label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Approve / Reject buttons */}
      <div style={{ display: 'flex', gap: 8 }}>
        <ActionBtn
          label={roleForApprove ? `Approve as ${chosenRole?.label}` : 'Select role to approve'}
          disabled={acting || !roleForApprove}
          onClick={approve}
          variant="success"
          flex
        />
        <ActionBtn
          label="Reject"
          disabled={acting}
          onClick={() => setRejectOpen(true)}
          variant="danger"
        />
      </div>

      {/* Reject reason modal */}
      {rejectOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 60,
          background: 'rgba(0,0,0,0.4)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }}>
          <div style={{
            background: '#fff',
            borderRadius: '20px 20px 0 0',
            padding: '24px 20px 32px',
            width: '100%',
            maxWidth: 500,
          }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: '#111827', marginBottom: 4 }}>
              Reject Registration
            </div>
            <div style={{ fontSize: 13, color: '#6B7280', marginBottom: 16 }}>
              Optionally provide a reason (visible to the user on next login).
            </div>
            <textarea
              value={reason}
              onChange={e => setReason(e.target.value)}
              placeholder="e.g. Not a registered staff member."
              rows={3}
              style={{
                width: '100%',
                borderRadius: 10,
                border: '1px solid #D1D5DB',
                padding: '10px 12px',
                fontSize: 16,
                fontFamily: "'DM Sans', sans-serif",
                resize: 'none',
                boxSizing: 'border-box',
                outline: 'none',
              }}
            />
            <div style={{ display: 'flex', gap: 10, marginTop: 14 }}>
              <button
                onClick={() => setRejectOpen(false)}
                style={{
                  flex: 1, padding: '12px', borderRadius: 10,
                  border: '1px solid #E5E7EB', background: '#F9FAFB',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  color: '#374151', fontFamily: 'inherit',
                }}
              >
                Cancel
              </button>
              <button
                onClick={reject}
                disabled={acting}
                style={{
                  flex: 1, padding: '12px', borderRadius: 10,
                  border: 'none', background: '#EF4444',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  color: '#fff', fontFamily: 'inherit',
                  opacity: acting ? 0.6 : 1,
                }}
              >
                Confirm Reject
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function ActionBtn({ label, onClick, disabled, variant, flex }) {
  const styles = {
    success: { bg: '#10B981', color: '#fff' },
    danger:  { bg: '#FEF2F2', color: '#EF4444' },
  }
  const s = styles[variant]
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        flex: flex ? 1 : undefined,
        padding: '10px 16px',
        borderRadius: 10,
        border: 'none',
        background: s.bg,
        color: s.color,
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        fontFamily: "'DM Sans', sans-serif",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {label}
    </button>
  )
}

export default function AdminUsers() {
  const [tab, setTab]     = useState('pending')
  const [users, setUsers] = useState([])

  useEffect(() => {
    const q = query(collection(db, 'users'), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(q, snap => {
      setUsers(snap.docs.map(d => ({ uid: d.id, ...d.data() })))
    })
    return unsub
  }, [])

  const filtered = users.filter(u => u.status === tab)
  const counts   = { pending: 0, approved: 0, rejected: 0 }
  users.forEach(u => { if (counts[u.status] !== undefined) counts[u.status]++ })

  return (
    <div style={{ minHeight: '100dvh', background: '#F8FAFB', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #E5E7EB',
        padding: '14px 20px',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <BackButton to="/admin" />
        <div style={{ fontSize: 18, fontWeight: 700, color: '#111827', marginTop: 10 }}>
          User Management
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #E5E7EB',
        display: 'flex',
        padding: '0 20px',
        position: 'sticky',
        top: 60,
        zIndex: 9,
      }}>
        {TABS.map(({ key, label, icon: Icon, color }) => {
          const active = tab === key
          return (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                padding: '12px 16px',
                border: 'none',
                borderBottom: active ? `2px solid ${color}` : '2px solid transparent',
                background: 'transparent',
                color: active ? color : '#9CA3AF',
                fontSize: 13,
                fontWeight: 600,
                cursor: 'pointer',
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: -1,
              }}
            >
              <Icon size={14} />
              {label}
              {counts[key] > 0 && (
                <span style={{
                  background: active ? color : '#E5E7EB',
                  color: active ? '#fff' : '#6B7280',
                  borderRadius: 10,
                  padding: '1px 6px',
                  fontSize: 11,
                  fontWeight: 700,
                }}>
                  {counts[key]}
                </span>
              )}
            </button>
          )
        })}
      </div>

      {/* List */}
      <div style={{ padding: '16px', maxWidth: 600, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 12 }}>
        {filtered.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 12,
            paddingTop: 60,
            color: '#9CA3AF',
            fontSize: 14,
          }}>
            {tab === 'pending' && <Clock size={36} strokeWidth={1.5} />}
            {tab === 'approved' && <CheckCircle size={36} strokeWidth={1.5} />}
            {tab === 'rejected' && <XCircle size={36} strokeWidth={1.5} />}
            No {tab} users
          </div>
        ) : (
          filtered.map(u => (
            <UserCard key={u.uid} user={u} tab={tab} />
          ))
        )}
      </div>
    </div>
  )
}
