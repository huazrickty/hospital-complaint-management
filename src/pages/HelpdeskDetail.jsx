import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { MapPin, Tag, Clock, Phone, User, FileText, Briefcase, AlertCircle, ImageOff, CheckCircle, Loader2, Camera } from 'lucide-react'
import BackButton from '../components/BackButton'
import { db } from '../lib/firebase'
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'

// ── Status config ─────────────────────────────────────────────────────────
const STATUS = {
  Pending:       { color: '#F59E0B', bg: '#FEF3C7' },
  'In Progress': { color: '#3B82F6', bg: '#DBEAFE' },
  Completed:     { color: '#10B981', bg: '#D1FAE5' },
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
        paddingInline: 10,
        paddingBlock: 4,
        borderRadius: 99,
        background: cfg.bg,
        color: cfg.color,
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 600,
        fontSize: 12,
        flexShrink: 0,
      }}
    >
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: cfg.color }} />
      {status}
    </span>
  )
}

// ── Detail row ────────────────────────────────────────────────────────────
function DetailRow({ icon: Icon, label, children }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 5,
          marginBottom: 5,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 11,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#9CA3AF',
        }}
      >
        {Icon && <Icon size={11} color="#9CA3AF" strokeWidth={2.5} />}
        {label}
      </div>
      <div
        style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          color: '#111827',
          lineHeight: 1.5,
        }}
      >
        {children}
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function HelpdeskDetail() {
  const { id }   = useParams()
  const navigate = useNavigate()

  const [complaint,    setComplaint]    = useState(null)
  const [loading,      setLoading]      = useState(true)
  const [notFound,     setNotFound]     = useState(false)
  const [workOrder,    setWorkOrder]    = useState('')
  const [woError,      setWoError]      = useState('')
  const [submitting,   setSubmitting]   = useState(false)
  const [imgError,     setImgError]     = useState(false)
  const [toast,        setToast]        = useState(null)

  function showToast(type, message, duration = 4000) {
    setToast({ type, message })
    setTimeout(() => setToast(null), duration)
  }

  useEffect(() => {
    async function load() {
      try {
        const snap = await getDoc(doc(db, 'complaints', id))
        if (!snap.exists()) { setNotFound(true); return }
        setComplaint({ _id: snap.id, ...snap.data() })
      } catch {
        setNotFound(true)
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  async function handleAssign() {
    if (!workOrder.trim()) {
      setWoError('Work order number is required')
      return
    }
    setSubmitting(true)
    setWoError('')
    try {
      await updateDoc(doc(db, 'complaints', id), {
        workOrderNumber:    workOrder.trim(),
        status:             'In Progress',
        updatedAt:          serverTimestamp(),
        helpdeskUpdatedAt:  serverTimestamp(),
      })
      showToast('success', `Work order ${workOrder.trim()} assigned.`, 2000)
      setTimeout(() => navigate('/helpdesk'), 1800)
    } catch {
      showToast('error', 'Failed to assign work order. Please try again.')
      setSubmitting(false)
    }
  }

  // ── Loading ──
  if (loading) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          background: '#F8FAFB',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: "'DM Sans', sans-serif",
          color: '#9CA3AF',
          fontSize: 14,
        }}
      >
        Loading…
      </div>
    )
  }

  // ── Not found ──
  if (notFound || !complaint) {
    return (
      <div
        style={{
          minHeight: '100dvh',
          background: '#F8FAFB',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          fontFamily: "'DM Sans', sans-serif",
          color: '#6B7280',
          fontSize: 14,
        }}
      >
        <AlertCircle size={32} color="#D1D5DB" />
        Complaint not found.
        <button
          onClick={() => navigate('/helpdesk')}
          style={{
            marginTop: 8,
            padding: '8px 20px',
            borderRadius: 10,
            border: 'none',
            background: '#0D7377',
            color: '#fff',
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 13,
            cursor: 'pointer',
          }}
        >
          Back to Dashboard
        </button>
      </div>
    )
  }

  const isPending    = complaint.status === 'Pending'
  const isCompleted  = complaint.status === 'Completed'
  const hasWorkOrder = complaint.workOrderNumber && complaint.workOrderNumber.trim() !== ''

  return (
    <div style={{ minHeight: '100dvh', background: '#F8FAFB', paddingBottom: 48 }}>

      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 32, left: 0, right: 0,
          display: 'flex', justifyContent: 'center', padding: '0 16px', zIndex: 1000,
          pointerEvents: 'none',
        }}>
          <div style={{
            pointerEvents: 'auto',
            display: 'flex', alignItems: 'center', gap: 10,
            padding: '14px 20px', borderRadius: 14,
            background: toast.type === 'success' ? '#10B981' : '#EF4444',
            color: '#fff',
            boxShadow: toast.type === 'success' ? '0 8px 32px rgba(16,185,129,0.40)' : '0 8px 32px rgba(239,68,68,0.40)',
            maxWidth: 420, fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: 14,
            animation: 'toastSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
          }}>
            {toast.type === 'success'
              ? <CheckCircle size={18} strokeWidth={2} />
              : <AlertCircle size={18} strokeWidth={2} />
            }
            {toast.message}
          </div>
        </div>
      )}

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
          maxWidth: 600,
          margin: '0 auto',
          padding: '20px 16px',
          position: 'relative',
          zIndex: 1,
          animation: 'fadeSlideUp 0.35s ease-out both',
        }}
      >
        {/* Back */}
        <div style={{ marginBottom: 20 }}>
          <BackButton to="/helpdesk" />
        </div>

        {/* Page header: complaint ID + status */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            flexWrap: 'wrap',
            marginBottom: 24,
          }}
        >
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '1.4rem',
              color: '#111827',
              letterSpacing: '-0.02em',
              lineHeight: 1.2,
            }}
          >
            {complaint.complaintId}
          </h1>
          <StatusBadge status={complaint.status} />
        </div>

        {/* ── Main info card ────────────────────────────────────────────── */}
        <div
          style={{
            background: '#fff',
            borderRadius: 20,
            border: '1px solid #F0F2F5',
            boxShadow: '0 2px 16px rgba(0,0,0,0.06)',
            padding: '24px 20px',
            marginBottom: 16,
          }}
        >

          {/* ── Problem Image ──────────────────────────────────────────── */}
          <div style={{ marginBottom: 22 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#9CA3AF',
                fontFamily: "'DM Sans', sans-serif",
                marginBottom: 10,
              }}
            >
              Problem Image
            </div>

            {!complaint.imageUrl || imgError ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: 8,
                  height: 160,
                  borderRadius: 12,
                  background: '#F9FAFB',
                  border: '1.5px dashed #D1D5DB',
                  color: '#9CA3AF',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                }}
              >
                <ImageOff size={28} color="#D1D5DB" />
                Image not available
              </div>
            ) : (
              <img
                src={complaint.imageUrl}
                alt={`Equipment problem — ${complaint.complaintId}`}
                onError={() => setImgError(true)}
                style={{
                  width: '100%',
                  maxHeight: 300,
                  objectFit: 'cover',
                  borderRadius: 12,
                  border: '1.5px solid #F0F2F5',
                  display: 'block',
                }}
              />
            )}
          </div>

          {/* Divider */}
          <div style={{ height: 1, background: '#F0F2F5', marginBottom: 20 }} />

          {/* ── Equipment details ──────────────────────────────────────── */}
          <DetailRow icon={Tag} label="Asset Number">
            <span style={{ fontWeight: 600 }}>{complaint.assetNumber}</span>
          </DetailRow>

          <DetailRow icon={MapPin} label="Ward / Location">
            {complaint.ward}
          </DetailRow>

          {/* Problem description */}
          <DetailRow icon={FileText} label="Problem Description">
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 10,
                background: '#F8FAFB',
                border: '1px solid #F0F2F5',
                lineHeight: 1.65,
                color: '#374151',
                fontSize: 14,
                fontFamily: "'DM Sans', sans-serif",
              }}
            >
              {complaint.description}
            </div>
          </DetailRow>

          {/* Divider */}
          <div style={{ height: 1, background: '#F0F2F5', marginBottom: 18 }} />

          {/* Reporter */}
          <DetailRow icon={User} label="Reporter Name">
            {complaint.reporterName}
          </DetailRow>

          <DetailRow icon={Phone} label="Phone Number">
            <a
              href={`tel:${complaint.phone}`}
              style={{
                color: '#0D7377',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              {complaint.phone}
            </a>
          </DetailRow>

          <DetailRow icon={Clock} label="Submitted">
            {formatDate(complaint.createdAt)}
          </DetailRow>

        </div>

        {/* ── Assign Work Order (Pending only) ─────────────────────────── */}
        {isPending && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(13,115,119,0.06) 0%, rgba(13,115,119,0.03) 100%)',
              border: '1.5px solid rgba(13,115,119,0.18)',
              borderRadius: 20,
              padding: '22px 20px',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 15,
                color: '#0D7377',
                marginBottom: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <Briefcase size={16} color="#0D7377" strokeWidth={2} />
              Assign Work Order
            </div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#6B7280',
                marginBottom: 16,
              }}
            >
              Enter a work order number to assign this complaint to Biomedical Engineering.
            </p>

            <div style={{ marginBottom: 10 }}>
              <input
                type="text"
                value={workOrder}
                onChange={e => { setWorkOrder(e.target.value); setWoError('') }}
                onKeyDown={e => { if (e.key === 'Enter') handleAssign() }}
                placeholder="e.g. WO-2026-0001"
                disabled={submitting}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '11px 14px',
                  borderRadius: 10,
                  border: `1.5px solid ${woError ? '#EF4444' : 'rgba(13,115,119,0.25)'}`,
                  background: '#fff',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 16,
                  color: '#111827',
                  outline: 'none',
                  transition: 'border-color 0.15s',
                }}
                onFocus={e => { if (!woError) e.target.style.borderColor = '#0D7377' }}
                onBlur={e  => { if (!woError) e.target.style.borderColor = 'rgba(13,115,119,0.25)' }}
              />
              {woError && (
                <p
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    marginTop: 6,
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 12,
                    color: '#EF4444',
                  }}
                >
                  <AlertCircle size={12} />
                  {woError}
                </p>
              )}
            </div>

            <button
              onClick={handleAssign}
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
              {submitting ? 'Assigning…' : 'Assign Work Order'}
            </button>
          </div>
        )}

        {/* ── Read-only work order (non-Pending + workOrderNumber set) ── */}
        {!isPending && hasWorkOrder && (
          <div
            style={{
              background: '#EFF6FF',
              border: '1.5px solid #BFDBFE',
              borderRadius: 16,
              padding: '18px 20px',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#3B82F6',
                marginBottom: 6,
                display: 'flex',
                alignItems: 'center',
                gap: 5,
              }}
            >
              <Briefcase size={11} color="#3B82F6" strokeWidth={2.5} />
              Work Order Number
            </div>
            <div
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 16,
                color: '#1D4ED8',
                letterSpacing: '0.01em',
              }}
            >
              {complaint.workOrderNumber}
            </div>
          </div>
        )}

        {/* ── Completed feedback section ────────────────────────────────── */}
        {isCompleted && (complaint.feedbackNote || complaint.feedbackImageUrl || complaint.completedBy) && (
          <div
            style={{
              background: '#F0FDF4',
              border: '1.5px solid #BBF7D0',
              borderRadius: 16,
              padding: '18px 20px',
              marginBottom: 16,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 16,
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 14,
                color: '#059669',
              }}
            >
              <CheckCircle size={15} color="#059669" strokeWidth={2} />
              Engineer Feedback
            </div>

            {complaint.feedbackImageUrl && (
              <div style={{ marginBottom: 14 }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9CA3AF', fontFamily: "'DM Sans', sans-serif", marginBottom: 8 }}>
                  Repair Evidence
                </div>
                <img
                  src={complaint.feedbackImageUrl}
                  alt="Repair evidence"
                  style={{ width: '100%', maxHeight: 240, objectFit: 'cover', borderRadius: 10, border: '1px solid #D1FAE5', display: 'block' }}
                />
              </div>
            )}

            {complaint.feedbackNote && (
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em', color: '#9CA3AF', fontFamily: "'DM Sans', sans-serif", marginBottom: 6 }}>
                  Resolution Notes
                </div>
                <div style={{ padding: '10px 12px', borderRadius: 8, background: '#fff', border: '1px solid #D1FAE5', fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#374151', lineHeight: 1.65 }}>
                  {complaint.feedbackNote}
                </div>
              </div>
            )}

            {complaint.completedBy && (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5,
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: '#059669',
                  fontWeight: 600,
                  marginBottom: 6,
                }}
              >
                <CheckCircle size={13} color="#059669" strokeWidth={2.5} />
                Completed by: {complaint.completedBy}
              </div>
            )}

            {complaint.completedAt && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: '#6B7280' }}>
                <Clock size={12} color="#10B981" strokeWidth={2} />
                Completed: {formatDate(complaint.completedAt)}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
