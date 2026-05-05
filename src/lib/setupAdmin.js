/**
 * One-time admin account bootstrapper.
 *
 * Runs on first app load (per browser). Creates the admin Firebase Auth account
 * and its Firestore document if it doesn't exist yet.
 *
 * Credentials: admin@hsb.my / adminhsb
 * (Change ADMIN_PASSWORD here and in Firebase Console after first deploy.)
 */

import { auth, db } from './firebase'
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'

const ADMIN_EMAIL    = 'admin@hsb.my'
const ADMIN_PASSWORD = 'adminhsb'
const LS_FLAG        = 'hcm_admin_initialized'

export async function initializeAdmin() {
  if (localStorage.getItem(LS_FLAG)) return

  try {
    // Try signing in — account already exists
    const cred = await signInWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD)
    await ensureAdminDoc(cred.user.uid)
    await signOut(auth)
    localStorage.setItem(LS_FLAG, '1')
  } catch (err) {
    const isNotFound =
      err.code === 'auth/user-not-found'      ||
      err.code === 'auth/invalid-credential'  ||
      err.code === 'auth/wrong-password'

    if (isNotFound) {
      try {
        // First-ever run — create the account
        const cred = await createUserWithEmailAndPassword(auth, ADMIN_EMAIL, ADMIN_PASSWORD)
        await ensureAdminDoc(cred.user.uid)
        await signOut(auth)
        localStorage.setItem(LS_FLAG, '1')
      } catch (createErr) {
        console.warn('[setupAdmin] Failed to create admin account:', createErr.code)
      }
    } else {
      // Network error etc — will retry next load
      console.warn('[setupAdmin] Sign-in error:', err.code)
    }
  }
}

async function ensureAdminDoc(uid) {
  const ref  = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  if (!snap.exists()) {
    await setDoc(ref, {
      uid,
      email:       ADMIN_EMAIL,
      displayName: 'Administrator',
      role:        'admin',
      status:      'approved',
      createdAt:   serverTimestamp(),
    })
  } else if (snap.data().role !== 'admin') {
    // Safety: ensure role is always admin even if doc was created incorrectly
    await setDoc(ref, { role: 'admin', status: 'approved' }, { merge: true })
  }
}
