import { useState, useEffect } from 'react'
import { doc, onSnapshot } from 'firebase/firestore'
import { db } from '../lib/firebase'

// Fallback used while loading or if Firestore is unavailable
const DEFAULT_WARD_GROUPS = [
  {
    label: 'Wards',
    items: [
      'Ward 1A', 'Ward 1B', 'Ward 1C', 'Ward 1D',
      'Ward 2A', 'Ward 2B', 'Ward 2C', 'Ward 2D',
      'Ward 3A', 'Ward 3B', 'Ward 3C', 'Ward 3D',
      'Ward 4A', 'Ward 4B', 'Ward 4C', 'Ward 4D',
      'Ward 5A', 'Ward 5B', 'Ward 5C', 'Ward 5D',
      'Ward 6A', 'Ward 6B', 'Ward 6C', 'Ward 6D',
      'Ward 7A', 'Ward 7B', 'Ward 7C', 'Ward 7D',
    ],
  },
  {
    label: 'Departments & Units',
    items: [
      'Klinik Pakar', 'Emergency', 'Radiology', 'Forensik', 'Blood Bank',
      'Rehabilitation', 'NICU', 'Labour Room', 'MOT', 'Laboratory',
      'ICU', 'PICU', 'PHDW', 'OT', 'ICL', 'CCU', 'CRW', 'Burn Unit', 'Hemodinamik',
    ],
  },
]

export function useWards() {
  const [wardGroups, setWardGroups] = useState(DEFAULT_WARD_GROUPS)
  const [loading,    setLoading]    = useState(true)

  useEffect(() => {
    const unsub = onSnapshot(
      doc(db, 'wards', 'config'),
      (snap) => {
        const groups = snap.exists() ? snap.data().groups : null
        if (groups && groups.length > 0) setWardGroups(groups)
        setLoading(false)
      },
      () => {
        // Network error — keep defaults
        setLoading(false)
      },
    )
    return unsub
  }, [])

  return { wardGroups, loading }
}
