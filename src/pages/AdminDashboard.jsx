import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { collection, onSnapshot, query } from 'firebase/firestore'
import { db } from '../lib/firebase'
import { useAuth } from '../context/AuthContext'
import { Users, ClipboardList, LogOut, Clock, CheckCircle, XCircle } from 'lucide-react'

export default function AdminDashboard() {
  const { userData, logout } = useAuth()
  const [userCounts, setUserCounts] = useState({ pending: 0, approved: 0, rejected: 0 })
  const [complaintCount, setComplaintCount] = useState(0)

  useEffect(() => {
    const unsubUsers = onSnapshot(query(collection(db, 'users')), snap => {
      const counts = { pending: 0, approved: 0, rejected: 0 }
      snap.forEach(d => {
        const s = d.data().status
        if (s === 'pending') counts.pending++
        else if (s === 'approved') counts.approved++
        else if (s === 'rejected') counts.rejected++
      })
      setUserCounts(counts)
    })

    const unsubComplaints = onSnapshot(query(collection(db, 'complaints')), snap => {
      setComplaintCount(snap.size)
    })

    return () => { unsubUsers(); unsubComplaints() }
  }, [])

  const statCards = [
    {
      label: 'Pending Approvals',
      value: userCounts.pending,
      icon: Clock,
      color: '#F59E0B',
      bg: '#FFFBEB',
    },
    {
      label: 'Approved Staff',
      value: userCounts.approved,
      icon: CheckCircle,
      color: '#10B981',
      bg: '#ECFDF5',
    },
    {
      label: 'Rejected',
      value: userCounts.rejected,
      icon: XCircle,
      color: '#EF4444',
      bg: '#FEF2F2',
    },
    {
      label: 'Total Complaints',
      value: complaintCount,
      icon: ClipboardList,
      color: '#0D7377',
      bg: '#F0FDFD',
    },
  ]

  return (
    <div style={{ minHeight: '100dvh', background: '#F8FAFB', fontFamily: "'DM Sans', sans-serif" }}>
      {/* Header */}
      <div style={{
        background: '#fff',
        borderBottom: '1px solid #E5E7EB',
        padding: '14px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        position: 'sticky',
        top: 0,
        zIndex: 10,
      }}>
        <div>
          <div style={{ fontSize: 18, fontWeight: 700, color: '#111827' }}>Admin Dashboard</div>
          <div style={{ fontSize: 12, color: '#6B7280', marginTop: 1 }}>
            Welcome, {userData?.displayName || 'Admin'}
          </div>
        </div>
        <button
          onClick={logout}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            background: '#FEF2F2',
            color: '#EF4444',
            border: 'none',
            borderRadius: 8,
            padding: '8px 14px',
            fontSize: 13,
            fontWeight: 600,
            cursor: 'pointer',
            fontFamily: 'inherit',
          }}
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>

      <div style={{ padding: '20px 16px', maxWidth: 600, margin: '0 auto' }}>
        {/* Stat grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: 12,
          marginBottom: 28,
        }}>
          {statCards.map(({ label, value, icon: Icon, color, bg }) => (
            <div key={label} style={{
              background: '#fff',
              borderRadius: 14,
              padding: '16px',
              border: '1px solid #E5E7EB',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
            }}>
              <div style={{
                width: 36,
                height: 36,
                borderRadius: 10,
                background: bg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 700, color: '#111827', lineHeight: 1 }}>
                  {value}
                </div>
                <div style={{ fontSize: 12, color: '#6B7280', marginTop: 4 }}>
                  {label}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quick links */}
        <div style={{ fontSize: 13, fontWeight: 600, color: '#6B7280', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Management
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <Link to="/admin/users" style={{ textDecoration: 'none' }}>
            <div style={{
              background: '#fff',
              borderRadius: 14,
              padding: '18px 20px',
              border: '1px solid #E5E7EB',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <div style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: '#F0FDFD',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Users size={20} color="#0D7377" />
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#111827' }}>User Management</div>
                  <div style={{ fontSize: 12, color: '#6B7280', marginTop: 2 }}>
                    Approve registrations, assign roles
                  </div>
                </div>
              </div>
              {userCounts.pending > 0 && (
                <div style={{
                  background: '#F59E0B',
                  color: '#fff',
                  borderRadius: 20,
                  padding: '2px 8px',
                  fontSize: 12,
                  fontWeight: 700,
                  minWidth: 24,
                  textAlign: 'center',
                }}>
                  {userCounts.pending}
                </div>
              )}
            </div>
          </Link>
        </div>
      </div>
    </div>
  )
}
