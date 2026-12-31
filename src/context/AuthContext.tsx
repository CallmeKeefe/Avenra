'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut as firebaseSignOut,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  updatePassword,
  reauthenticateWithCredential,
  signInWithCredential,
  EmailAuthProvider,
  PhoneAuthProvider,
  signInWithPhoneNumber,
  RecaptchaVerifier,
  deleteUser,
  type User,
  type Auth,
  type UserCredential,
} from 'firebase/auth'
import { getFirebaseAuth, googleProvider, githubProvider, initializeFirebase } from '@/lib/firebase'

export interface AuthContextValue {
  user: User | null
  loading: boolean
  error: string | null
  signInWithEmail: (email: string, password: string) => Promise<void>
  signUpWithEmail: (email: string, password: string) => Promise<void>
  signInWithGoogle: () => Promise<void>
  signInWithGitHub: () => Promise<void>
  signOut: () => Promise<void>
  sendEmailVerification: () => Promise<void>
  sendPasswordReset: (email: string) => Promise<void>
  updatePassword: (currentPassword: string, newPassword: string) => Promise<void>
  deleteAccount: () => Promise<void>
  // Phone auth
  initPhoneAuth: (recaptchaContainerId: string) => Promise<void>
  signInWithPhone: (phoneNumber: string) => Promise<string> // Returns verification ID
  confirmPhoneCode: (verificationId: string, code: string) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [recaptchaVerifier, setRecaptchaVerifier] = useState<RecaptchaVerifier | null>(null)

  useEffect(() => {
    // Initialize Firebase on client side
    initializeFirebase()
    const auth = getFirebaseAuth()
    if (!auth) {
      setLoading(false)
      return
    }
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const handleError = useCallback((err: unknown, defaultMsg: string) => {
    const message = err instanceof Error ? err.message : defaultMsg
    setError(message)
    throw err
  }, [])

  const signInWithEmail = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err) {
      handleError(err, 'Failed to sign in with email')
    }
  }, [handleError])

  const signUpWithEmail = useCallback(async (email: string, password: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      const cred = await createUserWithEmailAndPassword(auth, email, password)
      // Send email verification automatically
      if (cred.user) {
        await sendEmailVerification(cred.user)
      }
    } catch (err) {
      handleError(err, 'Failed to create account')
    }
  }, [handleError])

  const signInWithGoogle = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      await signInWithPopup(auth, googleProvider)
    } catch (err) {
      handleError(err, 'Failed to sign in with Google')
    }
  }, [handleError])

  const signInWithGitHub = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      await signInWithPopup(auth, githubProvider)
    } catch (err) {
      handleError(err, 'Failed to sign in with GitHub')
    }
  }, [handleError])

  const signOut = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth) return
    try {
      setError(null)
      await firebaseSignOut(auth)
    } catch (err) {
      handleError(err, 'Failed to sign out')
    }
  }, [handleError])

  const sendEmailVerificationFn = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth || !auth.currentUser) throw new Error('No user signed in')
    try {
      setError(null)
      await sendEmailVerification(auth.currentUser)
    } catch (err) {
      handleError(err, 'Failed to send verification email')
    }
  }, [handleError])

  const sendPasswordReset = useCallback(async (email: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      await sendPasswordResetEmail(auth, email)
    } catch (err) {
      handleError(err, 'Failed to send password reset email')
    }
  }, [handleError])

  const updatePasswordFn = useCallback(async (currentPassword: string, newPassword: string) => {
    const auth = getFirebaseAuth()
    if (!auth || !auth.currentUser) throw new Error('No user signed in')
    try {
      setError(null)
      const user = auth.currentUser
      const credential = EmailAuthProvider.credential(user.email!, currentPassword)
      await reauthenticateWithCredential(user, credential)
      await updatePassword(user, newPassword)
    } catch (err) {
      handleError(err, 'Failed to update password')
    }
  }, [handleError])

  const deleteAccount = useCallback(async () => {
    const auth = getFirebaseAuth()
    if (!auth || !auth.currentUser) throw new Error('No user signed in')
    try {
      setError(null)
      await deleteUser(auth.currentUser)
    } catch (err) {
      handleError(err, 'Failed to delete account')
    }
  }, [handleError])

  // Phone authentication
  const initPhoneAuth = useCallback(async (recaptchaContainerId: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      // Check if reCAPTCHA is already rendered
      if (recaptchaVerifier) return

      const verifier = new RecaptchaVerifier(auth, recaptchaContainerId, {
        size: 'invisible',
        callback: () => {},
        'expired-callback': () => {
          setRecaptchaVerifier(null)
        },
      })
      setRecaptchaVerifier(verifier)
      await verifier.render()
    } catch (err) {
      handleError(err, 'Failed to initialize phone authentication')
    }
  }, [handleError, recaptchaVerifier])

  const signInWithPhone = useCallback(async (phoneNumber: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    if (!recaptchaVerifier) throw new Error('reCAPTCHA not initialized. Call initPhoneAuth first.')
    try {
      setError(null)
      const confirmationResult = await signInWithPhoneNumber(auth, phoneNumber, recaptchaVerifier)
      return confirmationResult.verificationId
    } catch (err) {
      handleError(err, 'Failed to send SMS code')
      return ''
    }
  }, [handleError, recaptchaVerifier])

  const confirmPhoneCode = useCallback(async (verificationId: string, code: string) => {
    const auth = getFirebaseAuth()
    if (!auth) throw new Error('Firebase auth not initialized')
    try {
      setError(null)
      const credential = PhoneAuthProvider.credential(verificationId, code)
      await signInWithCredential(auth, credential)
    } catch (err) {
      handleError(err, 'Invalid verification code')
    }
  }, [handleError])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      error,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signInWithGitHub,
      signOut,
      sendEmailVerification: sendEmailVerificationFn,
      sendPasswordReset,
      updatePassword: updatePasswordFn,
      deleteAccount,
      initPhoneAuth,
      signInWithPhone,
      confirmPhoneCode,
    }),
    [
      user,
      loading,
      error,
      signInWithEmail,
      signUpWithEmail,
      signInWithGoogle,
      signInWithGitHub,
      signOut,
      sendEmailVerificationFn,
      sendPasswordReset,
      updatePasswordFn,
      deleteAccount,
      initPhoneAuth,
      signInWithPhone,
      confirmPhoneCode,
    ]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}