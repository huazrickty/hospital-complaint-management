import { createContext, useContext, useEffect, useState } from 'react'
import { auth, db } from '../lib/firebase'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
} from 'firebase/auth'
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user,     setUser]     = useState(null)
  const [userData, setUserData] = useState(null)
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    // Track the first resolution to avoid showing loading after sign-in/out cycles
    let firstResolved = false

    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser)

      if (firebaseUser) {
        try {
          const snap = await getDoc(doc(db, 'users', firebaseUser.uid))
          setUserData(snap.exists() ? snap.data() : null)
        } catch {
          setUserData(null)
        }
      } else {
        setUserData(null)
      }

      if (!firstResolved) {
        firstResolved = true
        setLoading(false)
      }
    })

    return unsub
  }, [])

  // ── Auth actions ──────────────────────────────────────────────────────────

  async function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  async function logout() {
    await signOut(auth)
  }

  async function register(email, password, displayName) {
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    await setDoc(doc(db, 'users', cred.user.uid), {
      uid:         cred.user.uid,
      email,
      displayName,
      role:        '',
      status:      'pending',
      createdAt:   serverTimestamp(),
      updatedAt:   serverTimestamp(),
    })
    // Sign out immediately — user must wait for admin approval
    await signOut(auth)
    return cred
  }

  return (
    <AuthContext.Provider value={{ user, userData, loading, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>')
  return ctx
}
