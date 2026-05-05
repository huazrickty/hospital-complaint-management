import { Link } from 'react-router-dom'
import { Plus } from 'lucide-react'
import BackButton from '../components/BackButton'

export default function NurseDashboard() {
  return (
    <div
      style={{
        minHeight: '100dvh',
        background: '#F8FAFB',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px 16px',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Dot grid — consistent with RoleSelectionPage */}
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
      <div style={{ position: 'relative', zIndex: 1 }}>
        <BackButton to="/" />
      </div>

      {/* Center content */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 20,
          position: 'relative',
          zIndex: 1,
          animation: 'fadeSlideUp 0.35s ease-out both',
        }}
      >
        {/* Title */}
        <div style={{ textAlign: 'center' }}>
          <h1
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontWeight: 800,
              fontSize: '1.75rem',
              color: '#0D7377',
              letterSpacing: '-0.025em',
              lineHeight: 1.2,
            }}
          >
            Nurse / Ward Staff
          </h1>
          <p
            style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 13,
              color: '#9CA3AF',
              marginTop: 6,
              letterSpacing: '0.04em',
            }}
          >
            Equipment Complaint Portal
          </p>
        </div>

        {/* CTA button */}
        <Link
          to="/nurse/new-complaint"
          style={{ width: '100%', maxWidth: 448, display: 'block', textDecoration: 'none' }}
        >
          <button
            style={{
              width: '100%',
              padding: '22px 28px',
              borderRadius: 20,
              background: 'linear-gradient(135deg, #0D7377 0%, #0a5a5e 100%)',
              color: '#fff',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 14,
              boxShadow:
                '0 12px 40px rgba(13,115,119,0.32), 0 4px 12px rgba(13,115,119,0.18)',
              transition: 'transform 0.15s ease, box-shadow 0.15s ease',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.transform = 'translateY(-2px) scale(1.01)'
              e.currentTarget.style.boxShadow =
                '0 18px 52px rgba(13,115,119,0.42)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.transform = ''
              e.currentTarget.style.boxShadow =
                '0 12px 40px rgba(13,115,119,0.32), 0 4px 12px rgba(13,115,119,0.18)'
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: 'rgba(255,255,255,0.18)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Plus size={24} strokeWidth={2.5} />
            </div>
            <span
              style={{
                fontFamily: "'Plus Jakarta Sans', sans-serif",
                fontWeight: 700,
                fontSize: '1.1rem',
                letterSpacing: '-0.01em',
              }}
            >
              Submit Equipment Complaint
            </span>
          </button>
        </Link>
      </div>
    </div>
  )
}
