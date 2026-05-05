import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase'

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

export async function seedWards() {
  const wardRef = doc(db, 'wards', 'config')
  const snap    = await getDoc(wardRef)
  if (!snap.exists()) {
    await setDoc(wardRef, { groups: DEFAULT_WARD_GROUPS })
  }
}
