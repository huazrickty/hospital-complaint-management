import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import {
  MapPin, Tag, Clock, Phone, User, FileText,
  Camera, CheckCircle, AlertCircle, ImageOff, Loader2, Info,
} from 'lucide-react'
import BackButton from '../components/BackButton'
import { db, storage } from '../lib/firebase'
import { doc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useAuth } from '../context/AuthContext'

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

// ── Inline image with error fallback ─────────────────────────────────────
function ComplaintImage({ src, alt }) {
  const [errored, setErrored] = useState(false)
  if (!src || errored) {
    return (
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
    )
  }
  return (
    <img
      src={src}
      alt={alt}
      onError={() => setErrored(true)}
      style={{
        width: '100%',
        maxHeight: 300,
        objectFit: 'cover',
        borderRadius: 12,
        border: '1.5px solid #F0F2F5',
        display: 'block',
      }}
    />
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function BiomedDetail() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const { userData } = useAuth()

  const [complaint,      setComplaint]      = useState(null)
  const [loading,        setLoading]        = useState(true)
  const [notFound,       setNotFound]       = useState(false)

  // Completion form state
  const fileInputRef                          = useRef(null)
  const [feedbackFile,   setFeedbackFile]     = useState(null)
  const [feedbackPreview, setFeedbackPreview] = useState(null)
  const [feedbackNote,   setFeedbackNote]     = useState('')
  const [submitting,     setSubmitting]       = useState(false)
  const [confirmOpen,    setConfirmOpen]      = useState(false)
  const [toast,          setToast]            = useState(null)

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

  function handleFileChange(e) {
    const file = e.target.files?.[0]
    if (!file) return
    setFeedbackFile(file)
    const reader = new FileReader()
    reader.onload = ev => setFeedbackPreview(ev.target.result)
    reader.readAsDataURL(file)
    e.target.value = ''
  }

  function handleComplete() {
    if (!feedbackFile || !feedbackNote.trim()) return
    setConfirmOpen(true)
  }

  async function doComplete() {
    setConfirmOpen(false)
    setSubmitting(true)
    try {
      const timestamp  = Date.now()
      const storageRef = ref(storage, `feedback/${timestamp}_${feedbackFile.name}`)
      await uploadBytes(storageRef, feedbackFile)
      const feedbackImageUrl = await getDownloadURL(storageRef)

      await updateDoc(doc(db, 'complaints', id), {
        status:           'Completed',
        feedbackNote:     feedbackNote.trim(),
        feedbackImageUrl,
        completedAt:      serverTimestamp(),
        updatedAt:        serverTimestamp(),
        completedBy:      userData?.displayName || userData?.email || 'Unknown',
      })

      showToast('success', 'Complaint marked as completed.', 2000)
      setTimeout(() => navigate('/biomed'), 1800)
    } catch {
      showToast('error', 'Failed to complete. Please try again.')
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
          gap: 8,
        }}
      >
        <Loader2 size={18} className="animate-spin" />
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
          onClick={() => navigate('/biomed')}
          style={{
            marginTop: 8,
            padding: '8px 20px',
            borderRadius: 10,
            border: 'none',
            background: '#3B82F6',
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

  const isPending     = complaint.status === 'Pending'
  const isInProgress  = complaint.status === 'In Progress'
  const isCompleted   = complaint.status === 'Completed'
  const hasWorkOrder  = complaint.workOrderNumber && complaint.workOrderNumber.trim() !== ''
  const canComplete   = !!feedbackFile && feedbackNote.trim().length > 0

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

      {/* Confirm completion modal */}
      {confirmOpen && (
        <div style={{
          position: 'fixed', inset: 0, zIndex: 200,
          background: 'rgba(0,0,0,0.45)', backdropFilter: 'blur(3px)',
          display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
        }}>
          <div style={{
            background: '#fff', borderRadius: '20px 20px 0 0',
            padding: '28px 20px 40px', width: '100%', maxWidth: 500,
          }}>
            <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: 16, color: '#111827', marginBottom: 8 }}>
              Confirm Completion
            </div>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 13, color: '#6B7280', marginBottom: 24 }}>
              This will mark the complaint as Completed and cannot be undone.
            </div>
            <div style={{ display: 'flex', gap: 12 }}>
              <button
                onClick={() => setConfirmOpen(false)}
                style={{
                  flex: 1, padding: '13px', borderRadius: 12,
                  border: '1px solid #E5E7EB', background: '#F9FAFB',
                  fontSize: 14, fontWeight: 600, cursor: 'pointer',
                  color: '#374151', fontFamily: "'DM Sans', sans-serif",
                }}
              >
                Cancel
              </button>
              <button
                onClick={doComplete}
                style={{
                  flex: 1, padding: '13px', borderRadius: 12,
                  border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)',
                  fontSize: 14, fontWeight: 700, cursor: 'pointer',
                  color: '#fff', fontFamily: "'DM Sans', sans-serif",
                  boxShadow: '0 4px 16px rgba(16,185,129,0.30)',
                }}
              >
                Yes, Mark Complete
              </button>
            </div>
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
          <BackButton to="/biomed" />
        </div>

        {/* Page header */}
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
          {/* Problem Image */}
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
            <ComplaintImage
              src={complaint.imageUrl}
              alt={`Equipment problem — ${complaint.complaintId}`}
            />
          </div>

          <div style={{ height: 1, background: '#F0F2F5', marginBottom: 20 }} />

          <DetailRow icon={Tag} label="Asset Number">
            <span style={{ fontWeight: 600 }}>{complaint.assetNumber}</span>
          </DetailRow>

          <DetailRow icon={MapPin} label="Ward / Location">
            {complaint.ward}
          </DetailRow>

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

          <div style={{ height: 1, background: '#F0F2F5', marginBottom: 18 }} />

          <DetailRow icon={User} label="Reporter Name">
            {complaint.reporterName}
          </DetailRow>

          <DetailRow icon={Phone} label="Phone Number">
            <a
              href={`tel:${complaint.phone}`}
              style={{ color: '#0D7377', fontWeight: 600, textDecoration: 'none' }}
            >
              {complaint.phone}
            </a>
          </DetailRow>

          <DetailRow icon={Clock} label="Submitted">
            {formatDate(complaint.createdAt)}
          </DetailRow>
        </div>

        {/* ── Work Order info box ───────────────────────────────────────── */}
        {hasWorkOrder && (
          <div
            style={{
              background: '#EFF6FF',
              border: '1.5px solid #BFDBFE',
              borderRadius: 16,
              padding: '16px 20px',
              marginBottom: 16,
              display: 'flex',
              alignItems: 'center',
              gap: 10,
            }}
          >
            <FileText size={16} color="#3B82F6" strokeWidth={2} style={{ flexShrink: 0 }} />
            <div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#3B82F6',
                  marginBottom: 2,
                }}
              >
                Work Order
              </div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 15,
                  color: '#1D4ED8',
                }}
              >
                {complaint.workOrderNumber}
              </div>
            </div>
          </div>
        )}

        {/* ── Pending — read-only info box ─────────────────────────────── */}
        {isPending && (
          <div
            style={{
              background: '#FFFBEB',
              border: '1.5px solid #FDE68A',
              borderRadius: 16,
              padding: '18px 20px',
              marginBottom: 16,
              display: 'flex',
              alignItems: 'flex-start',
              gap: 12,
            }}
          >
            <Info size={18} color="#D97706" strokeWidth={2} style={{ flexShrink: 0, marginTop: 1 }} />
            <div>
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: '#92400E',
                  marginBottom: 6,
                }}
              >
                Awaiting Work Order
              </div>
              <div
                style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: '#78350F',
                  lineHeight: 1.6,
                }}
              >
                This complaint is pending work order assignment by Helpdesk. You can review the details but cannot take action until a work order is assigned.
              </div>
            </div>
          </div>
        )}

        {/* ── Completion form (In Progress only) ───────────────────────── */}
        {isInProgress && (
          <div
            style={{
              background: 'linear-gradient(135deg, rgba(16,185,129,0.06) 0%, rgba(16,185,129,0.03) 100%)',
              border: '1.5px solid rgba(16,185,129,0.22)',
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
                color: '#059669',
                marginBottom: 4,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <CheckCircle size={16} color="#059669" strokeWidth={2} />
              Mark as Completed
            </div>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#6B7280',
                marginBottom: 20,
              }}
            >
              Upload repair evidence and describe the resolution before closing.
            </p>

            {/* Hidden file input */}
            <input
              type="file"
              accept="image/*"
              capture="environment"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: 'none' }}
            />

            {/* ── Repair Evidence Photo ── */}
            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#6B7280',
                  fontFamily: "'DM Sans', sans-serif",
                  marginBottom: 8,
                }}
              >
                Upload Photo of Completed Repair{' '}
                <span style={{ color: '#EF4444' }}>*</span>
              </div>

              {feedbackPreview ? (
                // Preview
                <div
                  style={{
                    position: 'relative',
                    borderRadius: 12,
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '1.5px solid #E5E7EB',
                  }}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <img
                    src={feedbackPreview}
                    alt="Repair evidence preview"
                    style={{
                      width: '100%',
                      height: 200,
                      objectFit: 'cover',
                      display: 'block',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: '32px 14px 10px',
                      background: 'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
                      display: 'flex',
                      justifyContent: 'flex-end',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        fontWeight: 600,
                        color: '#fff',
                        background: 'rgba(0,0,0,0.32)',
                        padding: '4px 12px',
                        borderRadius: 20,
                        backdropFilter: 'blur(6px)',
                      }}
                    >
                      Tap to change
                    </span>
                  </div>
                </div>
              ) : (
                // Upload zone
                <div
                  onClick={() => fileInputRef.current?.click()}
                  style={{
                    minHeight: 160,
                    borderRadius: 12,
                    border: '2px dashed #D1FAE5',
                    background: 'rgba(16,185,129,0.03)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 10,
                    cursor: 'pointer',
                    padding: '24px 16px',
                    transition: 'border-color 0.15s, background 0.15s',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = '#10B981'
                    e.currentTarget.style.background = 'rgba(16,185,129,0.06)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = '#D1FAE5'
                    e.currentTarget.style.background = 'rgba(16,185,129,0.03)'
                  }}
                >
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: 14,
                      background: 'rgba(16,185,129,0.10)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Camera size={24} color="#10B981" strokeWidth={1.75} />
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <p
                      style={{
                        fontFamily: "'Plus Jakarta Sans', sans-serif",
                        fontWeight: 600,
                        fontSize: 13,
                        color: '#374151',
                        marginBottom: 3,
                      }}
                    >
                      Tap to photograph completed repair
                    </p>
                    <p
                      style={{
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 12,
                        color: '#9CA3AF',
                      }}
                    >
                      or choose from gallery
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* ── Engineer Feedback textarea ── */}
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                  color: '#6B7280',
                  fontFamily: "'DM Sans', sans-serif",
                  marginBottom: 8,
                }}
              >
                Engineer Feedback{' '}
                <span style={{ color: '#EF4444' }}>*</span>
              </div>
              <textarea
                rows={3}
                value={feedbackNote}
                onChange={e => setFeedbackNote(e.target.value)}
                placeholder="Describe what was done to resolve the issue..."
                disabled={submitting}
                style={{
                  width: '100%',
                  boxSizing: 'border-box',
                  padding: '11px 14px',
                  borderRadius: 10,
                  border: '1.5px solid rgba(16,185,129,0.25)',
                  background: '#fff',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 16,
                  color: '#111827',
                  outline: 'none',
                  resize: 'none',
                  lineHeight: 1.65,
                  transition: 'border-color 0.15s',
                }}
                onFocus={e  => { e.target.style.borderColor = '#10B981' }}
                onBlur={e   => { e.target.style.borderColor = 'rgba(16,185,129,0.25)' }}
              />
            </div>

            {/* ── Mark as Completed button ── */}
            <button
              onClick={handleComplete}
              disabled={!canComplete || submitting}
              style={{
                width: '100%',
                padding: '14px',
                borderRadius: 12,
                border: 'none',
                cursor: (!canComplete || submitting) ? 'not-allowed' : 'pointer',
                background: (!canComplete || submitting)
                  ? 'linear-gradient(135deg, #D1D5DB, #9CA3AF)'
                  : 'linear-gradient(135deg, #10B981 0%, #059669 100%)',
                color: '#fff',
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 14,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: (!canComplete || submitting) ? 'none' : '0 4px 16px rgba(16,185,129,0.30)',
                transition: 'background 0.2s, box-shadow 0.2s, transform 0.15s',
                opacity: (!canComplete && !submitting) ? 0.7 : 1,
              }}
              onMouseEnter={e => { if (canComplete && !submitting) e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.transform = '' }}
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Uploading & Completing…
                </>
              ) : (
                <>
                  <CheckCircle size={16} strokeWidth={2.5} />
                  Mark as Completed
                </>
              )}
            </button>

            {!canComplete && !submitting && (
              <p
                style={{
                  marginTop: 10,
                  textAlign: 'center',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 12,
                  color: '#9CA3AF',
                }}
              >
                Both photo and feedback note are required
              </p>
            )}
          </div>
        )}

        {/* ── Completed feedback view ───────────────────────────────────── */}
        {isCompleted && (
          <div
            style={{
              background: '#F0FDF4',
              border: '1.5px solid #BBF7D0',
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
                color: '#059669',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                gap: 7,
              }}
            >
              <CheckCircle size={16} color="#059669" strokeWidth={2} />
              Engineer Feedback
            </div>

            {/* Feedback image */}
            {complaint.feedbackImageUrl && (
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: '#6B7280',
                    fontFamily: "'DM Sans', sans-serif",
                    marginBottom: 8,
                  }}
                >
                  Repair Evidence
                </div>
                <ComplaintImage
                  src={complaint.feedbackImageUrl}
                  alt="Repair evidence"
                />
              </div>
            )}

            {/* Feedback note */}
            {complaint.feedbackNote && (
              <div style={{ marginBottom: 16 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.1em',
                    color: '#6B7280',
                    fontFamily: "'DM Sans', sans-serif",
                    marginBottom: 8,
                  }}
                >
                  Resolution Notes
                </div>
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 10,
                    background: '#fff',
                    border: '1px solid #D1FAE5',
                    lineHeight: 1.65,
                    color: '#374151',
                    fontSize: 14,
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                >
                  {complaint.feedbackNote}
                </div>
              </div>
            )}

            {/* Completed by */}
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
                  marginBottom: 8,
                }}
              >
                <CheckCircle size={13} color="#059669" strokeWidth={2.5} />
                Completed by: {complaint.completedBy}
              </div>
            )}

            {/* Completed date */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#6B7280',
              }}
            >
              <Clock size={12} color="#10B981" strokeWidth={2} />
              <span>Completed: {formatDate(complaint.completedAt)}</span>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}
