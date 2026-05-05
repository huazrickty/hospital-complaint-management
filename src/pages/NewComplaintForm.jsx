import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Camera, Loader2, CheckCircle, AlertCircle, Send, X, ChevronDown } from 'lucide-react'
import BackButton from '../components/BackButton'
import { db, storage } from '../lib/firebase'
import { collection, addDoc, serverTimestamp } from 'firebase/firestore'
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage'
import { useWards } from '../hooks/useWards'

// ── Searchable ward dropdown ──────────────────────────────────────────────
function WardDropdown({ value, onChange, error, disabled, wardGroups = [] }) {
  const [open, setOpen]   = useState(false)
  const [query, setQuery] = useState('')
  const containerRef      = useRef(null)
  const searchRef         = useRef(null)

  // Close on outside click
  useEffect(() => {
    if (!open) return
    function onOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
        setQuery('')
      }
    }
    document.addEventListener('mousedown', onOutside)
    return () => document.removeEventListener('mousedown', onOutside)
  }, [open])

  const q = query.toLowerCase()
  const filtered = wardGroups
    .map(g => ({ ...g, items: g.items.filter(item => item.toLowerCase().includes(q)) }))
    .filter(g => g.items.length > 0)

  function select(ward) {
    onChange(ward)
    setOpen(false)
    setQuery('')
  }

  function clear(e) {
    e.stopPropagation()
    onChange('')
    setQuery('')
  }

  function handleTrigger() {
    if (disabled) return
    const next = !open
    setOpen(next)
    if (next) setTimeout(() => searchRef.current?.focus(), 30)
  }

  const borderColor = error ? '#EF4444' : open ? '#0D7377' : '#D1D5DB'

  return (
    <div ref={containerRef} style={{ position: 'relative' }}>
      {/* ── Closed trigger ── */}
      <div
        role="combobox"
        aria-expanded={open}
        onClick={handleTrigger}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '0 12px',
          height: 44,
          borderRadius: 10,
          border: `1.5px solid ${borderColor}`,
          background: disabled ? '#F9FAFB' : '#fff',
          cursor: disabled ? 'not-allowed' : 'pointer',
          transition: 'border-color 0.15s',
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 14,
          userSelect: 'none',
        }}
      >
        <span style={{ flex: 1, color: value ? '#111827' : '#9CA3AF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {value || 'Search or select ward...'}
        </span>

        {value ? (
          <button
            type="button"
            onClick={clear}
            style={{
              flexShrink: 0,
              width: 20,
              height: 20,
              borderRadius: 99,
              border: 'none',
              background: '#F3F4F6',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              padding: 0,
            }}
            aria-label="Clear selection"
          >
            <X size={11} color="#6B7280" />
          </button>
        ) : (
          <ChevronDown
            size={16}
            color="#9CA3AF"
            style={{
              flexShrink: 0,
              transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
              transition: 'transform 0.2s',
            }}
          />
        )}
      </div>

      {/* ── Dropdown panel ── */}
      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            left: 0,
            right: 0,
            zIndex: 200,
            borderRadius: 12,
            background: '#fff',
            border: '1.5px solid #E5E7EB',
            boxShadow: '0 8px 32px rgba(0,0,0,0.13)',
            overflow: 'hidden',
          }}
        >
          {/* Search input */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '10px 12px',
              borderBottom: '1px solid #F0F2F5',
            }}
          >
            <input
              ref={searchRef}
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              onKeyDown={e => { if (e.key === 'Escape') { setOpen(false); setQuery('') } }}
              placeholder="Search or select ward..."
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 16,
                color: '#111827',
                background: 'transparent',
              }}
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                style={{ border: 'none', background: 'none', cursor: 'pointer', padding: 0, display: 'flex' }}
              >
                <X size={13} color="#9CA3AF" />
              </button>
            )}
          </div>

          {/* Results */}
          <div
            style={{
              maxHeight: 200,
              overflowY: 'auto',
              WebkitOverflowScrolling: 'touch',
            }}
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  padding: '20px 12px',
                  textAlign: 'center',
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 13,
                  color: '#9CA3AF',
                }}
              >
                No wards found
              </div>
            ) : (
              filtered.map(group => (
                <div key={group.label}>
                  {/* Group header */}
                  <div
                    style={{
                      padding: '8px 12px 4px',
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: 10,
                      fontWeight: 700,
                      textTransform: 'uppercase',
                      letterSpacing: '0.12em',
                      color: '#9CA3AF',
                      background: '#FAFAFA',
                      borderBottom: '1px solid #F3F4F6',
                    }}
                  >
                    {group.label}
                  </div>

                  {group.items.map(item => (
                    <div
                      key={item}
                      onMouseDown={e => { e.preventDefault(); select(item) }}
                      style={{
                        padding: '10px 14px',
                        fontFamily: "'DM Sans', sans-serif",
                        fontSize: 13,
                        color: item === value ? '#0D7377' : '#111827',
                        fontWeight: item === value ? 600 : 400,
                        background: item === value ? 'rgba(13,115,119,0.06)' : 'transparent',
                        cursor: 'pointer',
                        borderBottom: '1px solid #F9FAFB',
                        transition: 'background 0.1s',
                      }}
                      onMouseEnter={e => {
                        if (item !== value) e.currentTarget.style.background = '#F9FAFB'
                      }}
                      onMouseLeave={e => {
                        e.currentTarget.style.background = item === value ? 'rgba(13,115,119,0.06)' : 'transparent'
                      }}
                    >
                      {item}
                    </div>
                  ))}
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

// ── Field wrapper: label + children + inline error ────────────────────────
function Field({ label, error, children }) {
  return (
    <div style={{ marginBottom: 20 }}>
      <label
        style={{
          display: 'block',
          fontSize: 11,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.1em',
          color: '#6B7280',
          marginBottom: 6,
          fontFamily: "'DM Sans', sans-serif",
        }}
      >
        {label}{' '}
        <span style={{ color: '#EF4444', fontWeight: 900 }}>*</span>
      </label>
      {children}
      {error && (
        <p
          style={{
            fontSize: 12,
            color: '#EF4444',
            marginTop: 5,
            fontFamily: "'DM Sans', sans-serif",
            display: 'flex',
            alignItems: 'center',
            gap: 4,
          }}
        >
          <AlertCircle size={12} />
          {error}
        </p>
      )}
    </div>
  )
}

// ── Section divider ──────────────────────────────────────────────────────
function SectionLabel({ children }) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        margin: '8px 0 20px',
      }}
    >
      <div style={{ flex: 1, height: 1, background: '#F0F2F5' }} />
      <span
        style={{
          fontSize: 10,
          fontWeight: 700,
          textTransform: 'uppercase',
          letterSpacing: '0.18em',
          color: '#BABFC7',
          fontFamily: "'DM Sans', sans-serif",
          whiteSpace: 'nowrap',
        }}
      >
        {children}
      </span>
      <div style={{ flex: 1, height: 1, background: '#F0F2F5' }} />
    </div>
  )
}

// ── Toast notification ────────────────────────────────────────────────────
function Toast({ toast }) {
  if (!toast) return null
  const ok = toast.type === 'success'
  return (
    <div
      style={{
        position: 'fixed',
        bottom: 32,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 16px',
        zIndex: 1000,
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          pointerEvents: 'auto',
          animation: 'toastSlideUp 0.35s cubic-bezier(0.34,1.56,0.64,1) both',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '14px 20px',
          borderRadius: 14,
          background: ok ? '#10B981' : '#EF4444',
          color: '#fff',
          boxShadow: ok
            ? '0 8px 32px rgba(16,185,129,0.40)'
            : '0 8px 32px rgba(239,68,68,0.40)',
          maxWidth: 420,
          width: '100%',
        }}
      >
        {ok ? <CheckCircle size={18} strokeWidth={2} /> : <AlertCircle size={18} strokeWidth={2} />}
        <span
          style={{
            fontFamily: "'DM Sans', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            lineHeight: 1.4,
          }}
        >
          {toast.message}
        </span>
      </div>
    </div>
  )
}

// ── Main component ────────────────────────────────────────────────────────
export default function NewComplaintForm() {
  const navigate    = useNavigate()
  const fileInputRef = useRef(null)
  const { wardGroups } = useWards()

  const [imageFile,    setImageFile]    = useState(null)
  const [imagePreview, setImagePreview] = useState(null)
  const [assetNumber,  setAssetNumber]  = useState('')
  const [ward,         setWard]         = useState('')
  const [description,  setDescription]  = useState('')
  const [reporterName, setReporterName] = useState('')
  const [phone,        setPhone]        = useState('')
  const [errors,       setErrors]       = useState({})
  const [submitting,   setSubmitting]   = useState(false)
  const [toast,        setToast]        = useState(null)

  // ── Image selection ─────────────────────────────────────────────────────
  const handleImageChange = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 10 * 1024 * 1024) {
      setErrors(prev => ({ ...prev, image: 'Image must be under 10 MB' }))
      return
    }
    setImageFile(file)
    setErrors(prev => ({ ...prev, image: undefined }))
    const reader = new FileReader()
    reader.onload = ev => setImagePreview(ev.target.result)
    reader.readAsDataURL(file)
    // Reset so same file can be re-selected
    e.target.value = ''
  }

  // ── Validation ──────────────────────────────────────────────────────────
  const validate = () => {
    const e = {}
    if (!imageFile)           e.image       = 'Photo of the problem is required'
    if (!assetNumber.trim())  e.assetNumber = 'Asset number is required'
    if (!ward.trim())         e.ward        = 'Ward / Location is required'
    if (!description.trim())  e.description = 'Problem description is required'
    if (!reporterName.trim()) e.reporterName = 'Your name is required'
    if (!phone.trim())        e.phone       = 'Phone number is required'
    return e
  }

  // ── Submit ──────────────────────────────────────────────────────────────
  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }

    setSubmitting(true)
    setErrors({})

    try {
      // 1. Upload image to Firebase Storage
      const timestamp  = Date.now()
      const storageRef = ref(storage, `complaints/${timestamp}_${imageFile.name}`)
      await uploadBytes(storageRef, imageFile)
      const imageUrl = await getDownloadURL(storageRef)

      // 2. Generate complaint ID: CMP-YYYYMMDD-XXX
      const now     = new Date()
      const yyyy    = now.getFullYear()
      const mm      = String(now.getMonth() + 1).padStart(2, '0')
      const dd      = String(now.getDate()).padStart(2, '0')
      const xxx     = String(Math.floor(Math.random() * 900) + 100)
      const complaintId = `CMP-${yyyy}${mm}${dd}-${xxx}`

      // 3. Save document to Firestore
      await addDoc(collection(db, 'complaints'), {
        complaintId,
        assetNumber:  assetNumber.trim(),
        ward:         ward.trim(),
        description:  description.trim(),
        reporterName: reporterName.trim(),
        phone:        phone.trim(),
        imageUrl,
        status:          'Pending',
        workOrderNumber: '',
        createdAt:  serverTimestamp(),
        updatedAt:  serverTimestamp(),
      })

      // 4. Success toast → redirect
      setToast({ type: 'success', message: `${complaintId} submitted successfully` })
      setTimeout(() => navigate('/'), 2500)

    } catch (err) {
      console.error('Submit error:', err)
      setToast({ type: 'error', message: 'Submission failed. Please try again.' })
      setTimeout(() => setToast(null), 4000)
      setSubmitting(false)
    }
  }

  // ── Upload zone styles ──────────────────────────────────────────────────
  const uploadZoneStyle = {
    minHeight: 188,
    borderRadius: 14,
    border: `2px dashed ${errors.image ? '#EF4444' : '#D1D5DB'}`,
    background: errors.image ? 'rgba(239,68,68,0.03)' : 'rgba(13,115,119,0.025)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    cursor: 'pointer',
    transition: 'border-color 0.15s, background 0.15s',
    padding: '24px 16px',
  }

  return (
    <>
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

        {/* Content */}
        <div
          style={{
            maxWidth: 540,
            margin: '0 auto',
            padding: '20px 16px',
            position: 'relative',
            zIndex: 1,
            animation: 'fadeSlideUp 0.35s ease-out both',
          }}
        >
          {/* Top nav */}
          <div style={{ marginBottom: 20 }}>
            <BackButton to="/nurse" />
          </div>

          {/* Page header */}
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
              New Complaint
            </h1>
            <p
              style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 13,
                color: '#6B7280',
                marginTop: 4,
              }}
            >
              Document the equipment issue clearly
            </p>
          </div>

          {/* ── Form ───────────────────────────────────────────────────── */}
          <form onSubmit={handleSubmit} noValidate>

            {/* White card */}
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
              {/* Hidden file input */}
              <input
                type="file"
                accept="image/*"
                capture="environment"
                ref={fileInputRef}
                onChange={handleImageChange}
                style={{ display: 'none' }}
              />

              {/* ── 1. Picture of Problem ──────────────────────────── */}
              <Field label="Picture of Problem" error={errors.image}>
                {imagePreview ? (
                  // Preview state
                  <div
                    style={{
                      position: 'relative',
                      borderRadius: 14,
                      overflow: 'hidden',
                      cursor: 'pointer',
                      border: '1.5px solid #E5E7EB',
                    }}
                    onClick={() => fileInputRef.current?.click()}
                  >
                    <img
                      src={imagePreview}
                      alt="Equipment problem preview"
                      style={{
                        width: '100%',
                        height: 220,
                        objectFit: 'cover',
                        display: 'block',
                      }}
                    />
                    {/* Gradient overlay with change label */}
                    <div
                      style={{
                        position: 'absolute',
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: '40px 14px 12px',
                        background:
                          'linear-gradient(to top, rgba(0,0,0,0.55) 0%, transparent 100%)',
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
                  // Empty upload zone
                  <div
                    style={uploadZoneStyle}
                    onClick={() => fileInputRef.current?.click()}
                    onMouseEnter={e => {
                      if (!errors.image) {
                        e.currentTarget.style.borderColor = '#0D7377'
                        e.currentTarget.style.background = 'rgba(13,115,119,0.04)'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!errors.image) {
                        e.currentTarget.style.borderColor = '#D1D5DB'
                        e.currentTarget.style.background = 'rgba(13,115,119,0.025)'
                      }
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 14,
                        background: 'rgba(13,115,119,0.08)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Camera size={26} color="#0D7377" strokeWidth={1.75} />
                    </div>
                    <div style={{ textAlign: 'center' }}>
                      <p
                        style={{
                          fontFamily: "'Plus Jakarta Sans', sans-serif",
                          fontWeight: 600,
                          fontSize: 14,
                          color: '#374151',
                          marginBottom: 3,
                        }}
                      >
                        Tap to photograph equipment
                      </p>
                      <p
                        style={{
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: 12,
                          color: '#9CA3AF',
                        }}
                      >
                        or choose from gallery · JPG, PNG · Max 10 MB
                      </p>
                    </div>
                  </div>
                )}
              </Field>

              {/* ── Equipment Details ───────────────────────────────── */}
              <SectionLabel>Equipment Details</SectionLabel>

              {/* 2. Asset Number */}
              <Field label="Asset Number" error={errors.assetNumber}>
                <input
                  type="text"
                  className={`form-input${errors.assetNumber ? ' error' : ''}`}
                  placeholder="Enter asset number"
                  value={assetNumber}
                  onChange={e => setAssetNumber(e.target.value)}
                  disabled={submitting}
                />
              </Field>

              {/* 3. Ward / Location */}
              <Field label="Ward / Location" error={errors.ward}>
                <WardDropdown
                  value={ward}
                  onChange={setWard}
                  error={errors.ward}
                  disabled={submitting}
                  wardGroups={wardGroups}
                />
              </Field>

              {/* ── Problem Details ─────────────────────────────────── */}
              <SectionLabel>Problem Details</SectionLabel>

              {/* 4. Problem Description */}
              <Field label="Problem Description" error={errors.description}>
                <textarea
                  className={`form-input${errors.description ? ' error' : ''}`}
                  style={{ resize: 'none', lineHeight: 1.65 }}
                  rows={4}
                  placeholder="Describe the equipment problem..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  disabled={submitting}
                />
              </Field>

              {/* ── Contact Information ─────────────────────────────── */}
              <SectionLabel>Contact Information</SectionLabel>

              {/* 5. Reporter Name */}
              <Field label="Reporter Name" error={errors.reporterName}>
                <input
                  type="text"
                  className={`form-input${errors.reporterName ? ' error' : ''}`}
                  placeholder="Your full name"
                  value={reporterName}
                  onChange={e => setReporterName(e.target.value)}
                  disabled={submitting}
                />
              </Field>

              {/* 6. Phone Number */}
              <Field label="Phone Number" error={errors.phone}>
                <input
                  type="tel"
                  className={`form-input${errors.phone ? ' error' : ''}`}
                  placeholder="e.g. 012-3456789"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  disabled={submitting}
                />
              </Field>

            </div>{/* end card */}

            {/* ── 7. Submit button ────────────────────────────────── */}
            <button
              type="submit"
              disabled={submitting}
              style={{
                width: '100%',
                padding: '18px 24px',
                borderRadius: 16,
                border: 'none',
                cursor: submitting ? 'not-allowed' : 'pointer',
                background: submitting
                  ? 'linear-gradient(135deg, #9CA3AF 0%, #6B7280 100%)'
                  : 'linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)',
                color: '#fff',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 10,
                boxShadow: submitting
                  ? 'none'
                  : '0 8px 32px rgba(13,115,119,0.28)',
                transition: 'background 0.2s, box-shadow 0.2s, transform 0.15s',
              }}
              onMouseEnter={e => {
                if (!submitting) e.currentTarget.style.transform = 'translateY(-1px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = ''
              }}
            >
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Uploading &amp; Submitting…
                  </span>
                </>
              ) : (
                <>
                  <Send size={18} strokeWidth={2} />
                  <span
                    style={{
                      fontFamily: "'Plus Jakarta Sans', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                    }}
                  >
                    Submit Complaint
                  </span>
                </>
              )}
            </button>

          </form>
        </div>
      </div>

      {/* Toast overlay */}
      <Toast toast={toast} />
    </>
  )
}
