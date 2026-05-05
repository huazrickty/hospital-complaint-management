import { useState, useEffect, useRef } from 'react'
import {
  Search, X, MapPin, Tag, Clock, Phone, User, FileText,
  CheckCircle, ChevronDown, ChevronUp, ImageOff, AlertCircle,
} from 'lucide-react'
import BackButton from '../components/BackButton'
import { db } from '../lib/firebase'
import { collection, onSnapshot } from 'firebase/firestore'
import { useWards } from '../hooks/useWards'

// ── Status config ─────────────────────────────────────────────────────────
const STATUS = {
  Pending:       { color: '#F59E0B', bg: '#FEF3C7', accent: '#F59E0B' },
  'In Progress': { color: '#3B82F6', bg: '#DBEAFE', accent: '#3B82F6' },
  Completed:     { color: '#10B981', bg: '#D1FAE5', accent: '#10B981' },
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
      <span style={{ width: 5, height: 5, borderRadius: '50%', background: cfg.color }} />
      {status}
    </span>
  )
}

// ── Image with error fallback ─────────────────────────────────────────────
function FallbackImage({ src, alt, maxHeight = 260 }) {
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
          height: 120,
          borderRadius: 10,
          background: '#F9FAFB',
          border: '1.5px dashed #D1D5DB',
          color: '#9CA3AF',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 12,
        }}
      >
        <ImageOff size={22} color="#D1D5DB" />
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
        maxHeight,
        objectFit: 'cover',
        borderRadius: 10,
        border: '1px solid #F0F2F5',
        display: 'block',
      }}
    />
  )
}

// ── Expanded complaint detail ─────────────────────────────────────────────
function ExpandedDetails({ complaint }) {
  const isCompleted  = complaint.status === 'Completed'
  const hasWorkOrder = complaint.workOrderNumber && complaint.workOrderNumber.trim() !== ''

  return (
    <div
      style={{
        borderTop: '1px solid #F0F2F5',
        padding: '16px 16px 20px',
        background: '#FAFBFC',
        borderBottomLeftRadius: 14,
        borderBottomRightRadius: 14,
      }}
    >
      {/* Problem image */}
      <div style={{ marginBottom: 16 }}>
        <SectionMini label="Problem Image" />
        <FallbackImage
          src={complaint.imageUrl}
          alt={`Problem — ${complaint.complaintId}`}
          maxHeight={220}
        />
      </div>

      {/* Problem description */}
      {complaint.description && (
        <div style={{ marginBottom: 14 }}>
          <SectionMini label="Problem Description" />
          <div
            style={{
              padding: '10px 12px',
              borderRadius: 8,
              background: '#F3F4F6',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#374151',
              lineHeight: 1.65,
            }}
          >
            {complaint.description}
          </div>
        </div>
      )}

      {/* Reporter / phone */}
      <div style={{ display: 'flex', gap: 16, marginBottom: 14, flexWrap: 'wrap' }}>
        {complaint.reporterName && (
          <div style={{ flex: 1, minWidth: 120 }}>
            <SectionMini label="Reporter" />
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#374151',
              }}
            >
              <User size={13} color="#9CA3AF" strokeWidth={2} />
              {complaint.reporterName}
            </span>
          </div>
        )}
        {complaint.phone && (
          <div style={{ flex: 1, minWidth: 120 }}>
            <SectionMini label="Phone" />
            <a
              href={`tel:${complaint.phone}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#0D7377',
                fontWeight: 600,
                textDecoration: 'none',
              }}
            >
              <Phone size={13} color="#0D7377" strokeWidth={2} />
              {complaint.phone}
            </a>
          </div>
        )}
      </div>

      {/* Work order */}
      {hasWorkOrder && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '10px 12px',
            borderRadius: 8,
            background: '#EFF6FF',
            border: '1px solid #BFDBFE',
            marginBottom: 14,
          }}
        >
          <FileText size={13} color="#3B82F6" strokeWidth={2} style={{ flexShrink: 0 }} />
          <div>
            <span
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 10,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.1em',
                color: '#3B82F6',
                display: 'block',
                marginBottom: 1,
              }}
            >
              Work Order
            </span>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 13,
                color: '#1D4ED8',
              }}
            >
              {complaint.workOrderNumber}
            </span>
          </div>
        </div>
      )}

      {/* Engineer feedback (Completed only) */}
      {isCompleted && (complaint.feedbackNote || complaint.feedbackImageUrl) ? (
        <div
          style={{
            padding: '14px 14px',
            borderRadius: 10,
            background: '#F0FDF4',
            border: '1px solid #BBF7D0',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 12,
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 700,
              fontSize: 13,
              color: '#059669',
            }}
          >
            <CheckCircle size={14} color="#059669" strokeWidth={2.5} />
            Repair Feedback
          </div>

          {complaint.feedbackImageUrl && (
            <div style={{ marginBottom: 10 }}>
              <FallbackImage
                src={complaint.feedbackImageUrl}
                alt="Repair evidence"
                maxHeight={180}
              />
            </div>
          )}

          {complaint.feedbackNote && (
            <div
              style={{
                padding: '10px 12px',
                borderRadius: 8,
                background: '#fff',
                border: '1px solid #D1FAE5',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#374151',
                lineHeight: 1.65,
                marginBottom: 8,
              }}
            >
              {complaint.feedbackNote}
            </div>
          )}

          {complaint.completedBy && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#059669',
                fontWeight: 600,
                marginBottom: 6,
              }}
            >
              <CheckCircle size={12} color="#059669" strokeWidth={2.5} />
              Completed by: {complaint.completedBy}
            </div>
          )}

          {complaint.completedAt && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 5,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                color: '#6B7280',
              }}
            >
              <Clock size={11} color="#10B981" strokeWidth={2} />
              Completed: {formatDate(complaint.completedAt)}
            </div>
          )}
        </div>
      ) : !isCompleted ? (
        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 13,
            color: '#9CA3AF',
            fontStyle: 'italic',
            textAlign: 'center',
            padding: '8px 0 4px',
          }}
        >
          Awaiting resolution…
        </div>
      ) : null}
    </div>
  )
}

// ── Tiny section label inside expanded details ────────────────────────────
function SectionMini({ label }) {
  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 10,
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        color: '#9CA3AF',
        marginBottom: 6,
      }}
    >
      {label}
    </div>
  )
}

// ── Complaint card (accordion) ────────────────────────────────────────────
function ComplaintCard({ complaint, expanded, onToggle }) {
  const accentColor = (STATUS[complaint.status] || {}).accent || '#9CA3AF'

  return (
    <div
      style={{
        borderRadius: 14,
        background: '#fff',
        border: `1px solid ${expanded ? 'rgba(13,115,119,0.18)' : '#F0F2F5'}`,
        boxShadow: expanded
          ? '0 4px 20px rgba(13,115,119,0.10)'
          : '0 1px 6px rgba(0,0,0,0.06)',
        overflow: 'hidden',
        marginBottom: 10,
        transition: 'box-shadow 0.2s, border-color 0.2s',
      }}
    >
      {/* Clickable header row */}
      <div
        onClick={onToggle}
        style={{
          display: 'flex',
          cursor: 'pointer',
        }}
      >
        {/* Left accent bar */}
        <div style={{ width: 4, background: accentColor, flexShrink: 0 }} />

        {/* Card content */}
        <div style={{ flex: 1, padding: '12px 14px', minWidth: 0 }}>
          {/* Row 1: ID + status + chevron */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              marginBottom: 7,
            }}
          >
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: 12,
                color: '#111827',
                letterSpacing: '0.01em',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
            >
              {complaint.complaintId}
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
              <StatusBadge status={complaint.status} />
              {expanded
                ? <ChevronUp  size={14} color="#9CA3AF" />
                : <ChevronDown size={14} color="#9CA3AF" />
              }
            </div>
          </div>

          {/* Row 2: Ward + Asset */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 7,
              flexWrap: 'wrap',
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#374151',
              }}
            >
              <MapPin size={11} color="#9CA3AF" strokeWidth={2} />
              {complaint.ward}
            </span>
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 3,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 12,
                color: '#374151',
              }}
            >
              <Tag size={11} color="#9CA3AF" strokeWidth={2} />
              {complaint.assetNumber}
            </span>
          </div>

          {/* Row 3: Date */}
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
            <Clock size={10} color="#9CA3AF" strokeWidth={2} />
            {formatDate(complaint.createdAt)}
          </div>
        </div>
      </div>

      {/* Expanded details */}
      {expanded && <ExpandedDetails complaint={complaint} />}
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function FeedbackSearch() {
  const { wardGroups } = useWards()
  const [allComplaints,  setAllComplaints]  = useState([])
  const [searchQuery,    setSearchQuery]    = useState('')
  const [selectedWard,   setSelectedWard]   = useState(null)
  const [expandedId,     setExpandedId]     = useState(null)
  const [viewedFeedback, setViewedFeedback] = useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('viewedFeedback') || '[]'))
    } catch {
      return new Set()
    }
  })
  const searchRef = useRef(null)

  // ── Load ALL complaints once (real-time) — used for search + badges ────
  useEffect(() => {
    const unsub = onSnapshot(collection(db, 'complaints'), snap => {
      const docs = snap.docs.map(d => ({ _id: d.id, ...d.data() }))
      setAllComplaints(docs)
    })
    return unsub
  }, [])

  // ── Mark a completed complaint as viewed in localStorage ──────────────
  function markViewed(id) {
    setViewedFeedback(prev => {
      if (prev.has(id)) return prev
      const next = new Set(prev)
      next.add(id)
      localStorage.setItem('viewedFeedback', JSON.stringify([...next]))
      return next
    })
  }

  // ── Compute unviewed completed counts per ward (drives badges) ────────
  const wardActiveCounts = {}
  allComplaints.forEach(c => {
    if (c.status === 'Completed' && !viewedFeedback.has(c._id)) {
      wardActiveCounts[c.ward] = (wardActiveCounts[c.ward] || 0) + 1
    }
  })

  // ── Client-side search (partial match, 1+ chars) ──────────────────────
  const trimmedQuery = searchQuery.trim()
  const isSearchActive = trimmedQuery.length >= 1
  const isWardActive   = !!selectedWard

  const searchResults = isSearchActive
    ? allComplaints
        .filter(c =>
          c.assetNumber &&
          c.assetNumber.toLowerCase().includes(trimmedQuery.toLowerCase())
        )
        .sort((a, b) => {
          const ta = a.createdAt?.toDate?.() ?? new Date(0)
          const tb = b.createdAt?.toDate?.() ?? new Date(0)
          return tb - ta
        })
    : []

  const wardResults = isWardActive
    ? allComplaints
        .filter(c => c.ward === selectedWard)
        .sort((a, b) => {
          const ta = a.createdAt?.toDate?.() ?? new Date(0)
          const tb = b.createdAt?.toDate?.() ?? new Date(0)
          return tb - ta
        })
    : []

  function handleSearchChange(val) {
    setSearchQuery(val)
    setSelectedWard(null)
    setExpandedId(null)
  }

  function handleWardSelect(ward) {
    setSelectedWard(prev => (prev === ward ? null : ward))
    setSearchQuery('')
    setExpandedId(null)
    searchRef.current?.blur()
  }

  function handleClear() {
    setSelectedWard(null)
    setSearchQuery('')
    setExpandedId(null)
  }

  function toggleExpand(id, status) {
    setExpandedId(prev => (prev === id ? null : id))
    if (status === 'Completed') markViewed(id)
  }

  const showResults = isSearchActive || isWardActive
  const results     = isSearchActive ? searchResults : wardResults

  return (
    <div style={{ minHeight: '100dvh', background: '#F8FAFB', paddingBottom: 56 }}>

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
        {/* Back */}
        <div style={{ marginBottom: 20 }}>
          <BackButton to="/" />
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
            Check Complaint Status
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#6B7280',
              marginTop: 4,
            }}
          >
            Search by asset number or browse by ward
          </p>
        </div>

        {/* ── Search bar ────────────────────────────────────────────────── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 14px',
            height: 50,
            borderRadius: 14,
            background: '#fff',
            border: '1.5px solid #E5E7EB',
            boxShadow: '0 1px 6px rgba(0,0,0,0.06)',
            marginBottom: 24,
            transition: 'border-color 0.15s, box-shadow 0.15s',
          }}
          onFocusCapture={e => {
            e.currentTarget.style.borderColor = '#0D7377'
            e.currentTarget.style.boxShadow   = '0 0 0 3px rgba(13,115,119,0.10)'
          }}
          onBlurCapture={e => {
            e.currentTarget.style.borderColor = '#E5E7EB'
            e.currentTarget.style.boxShadow   = '0 1px 6px rgba(0,0,0,0.06)'
          }}
        >
          <Search size={18} color="#9CA3AF" strokeWidth={2} style={{ flexShrink: 0 }} />
          <input
            ref={searchRef}
            type="text"
            value={searchQuery}
            onChange={e => handleSearchChange(e.target.value)}
            placeholder="Enter asset number..."
            style={{
              flex: 1,
              border: 'none',
              outline: 'none',
              background: 'transparent',
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 16,
              color: '#111827',
            }}
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              style={{
                width: 22,
                height: 22,
                borderRadius: 99,
                border: 'none',
                background: '#F3F4F6',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                flexShrink: 0,
                padding: 0,
              }}
            >
              <X size={12} color="#6B7280" />
            </button>
          )}
        </div>

        {/* ── Search results ─────────────────────────────────────────────── */}
        {isSearchActive && (
          <div style={{ marginBottom: 28 }}>
            <div
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 11,
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '0.12em',
                color: '#9CA3AF',
                marginBottom: 12,
              }}
            >
              Results for "{trimmedQuery}"
            </div>

            {searchResults.length === 0 ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 10,
                  padding: '40px 16px',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: '#9CA3AF',
                }}
              >
                <AlertCircle size={28} color="#E5E7EB" />
                No complaints found for this asset number
              </div>
            ) : (
              searchResults.map(c => (
                <ComplaintCard
                  key={c._id}
                  complaint={c}
                  expanded={expandedId === c._id}
                  onToggle={() => toggleExpand(c._id, c.status)}
                />
              ))
            )}
          </div>
        )}

        {/* ── Ward browse (hidden when search is active) ─────────────────── */}
        {!isSearchActive && (
          <div>
            {/* Section header */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontFamily: "'Plus Jakarta Sans', sans-serif",
                  fontWeight: 700,
                  fontSize: 14,
                  color: '#111827',
                }}
              >
                Browse by Ward / Location
              </div>
              {isWardActive && (
                <button
                  type="button"
                  onClick={handleClear}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 4,
                    padding: '4px 10px',
                    borderRadius: 99,
                    border: 'none',
                    background: '#F3F4F6',
                    cursor: 'pointer',
                    fontFamily: "'DM Sans', sans-serif",
                    fontWeight: 600,
                    fontSize: 12,
                    color: '#6B7280',
                  }}
                >
                  <X size={11} />
                  Clear
                </button>
              )}
            </div>

            {/* Ward chip groups */}
            {wardGroups.map(group => (
              <div key={group.label} style={{ marginBottom: 20 }}>
                {/* Group label */}
                <div
                  style={{
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: 10,
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    color: '#9CA3AF',
                    marginBottom: 8,
                  }}
                >
                  {group.label}
                </div>

                {/* Chips */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                  {group.items.map(ward => {
                    const active     = selectedWard === ward
                    const badgeCount = wardActiveCounts[ward] || 0
                    return (
                      <button
                        key={ward}
                        type="button"
                        onClick={() => handleWardSelect(ward)}
                        style={{
                          position: 'relative',
                          padding: '5px 12px',
                          borderRadius: 99,
                          border: active
                            ? 'none'
                            : badgeCount > 0
                              ? '1px solid #6EE7B7'
                              : '1px solid #E5E7EB',
                          background: active ? '#0D7377' : '#F9FAFB',
                          color: active ? '#fff' : '#374151',
                          fontFamily: "'DM Sans', sans-serif",
                          fontWeight: active ? 600 : 400,
                          fontSize: 12,
                          cursor: 'pointer',
                          transition: 'background 0.15s, color 0.15s, border-color 0.15s',
                          whiteSpace: 'nowrap',
                        }}
                        onMouseEnter={e => {
                          if (!active) {
                            e.currentTarget.style.background  = '#F0F2F5'
                            e.currentTarget.style.borderColor = '#D1D5DB'
                          }
                        }}
                        onMouseLeave={e => {
                          if (!active) {
                            e.currentTarget.style.background  = '#F9FAFB'
                            e.currentTarget.style.borderColor = badgeCount > 0 ? '#6EE7B7' : '#E5E7EB'
                          }
                        }}
                      >
                        {ward}
                        {/* Active complaint badge */}
                        {badgeCount > 0 && !active && (
                          <span
                            style={{
                              position: 'absolute',
                              top: -6,
                              right: -6,
                              minWidth: 16,
                              height: 16,
                              paddingInline: 4,
                              borderRadius: 99,
                              background: '#10B981',
                              color: '#fff',
                              fontSize: 10,
                              fontWeight: 700,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              lineHeight: 1,
                              animation: 'pulseDot 2s ease-in-out infinite',
                              border: '2px solid #F8FAFB',
                            }}
                          >
                            {badgeCount}
                          </span>
                        )}
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}

            {/* Ward results */}
            {isWardActive && (
              <div style={{ marginTop: 4 }}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                  <span
                    style={{
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 11,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: '#9CA3AF',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {selectedWard} · {wardResults.length} complaint{wardResults.length !== 1 ? 's' : ''}
                  </span>
                  <div style={{ flex: 1, height: 1, background: '#E5E7EB' }} />
                </div>

                {wardResults.length === 0 ? (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: 10,
                      padding: '40px 16px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 13,
                      color: '#9CA3AF',
                    }}
                  >
                    <AlertCircle size={28} color="#E5E7EB" />
                    No complaints found for {selectedWard}
                  </div>
                ) : (
                  wardResults.map(c => (
                    <ComplaintCard
                      key={c._id}
                      complaint={c}
                      expanded={expandedId === c._id}
                      onToggle={() => toggleExpand(c._id, c.status)}
                    />
                  ))
                )}
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}
