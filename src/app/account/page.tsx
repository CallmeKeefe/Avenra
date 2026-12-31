'use client'

import { useState } from 'react'
import { useTranslation } from '@/lib/i18n/use-translation'
import { Button } from '@/components/Button'
import { Input } from '@/components/Input'
import { Card } from '@/components/Card'
import { useAuth } from '@/context/AuthContext'
import { AlertCircle, CheckCircle, Mail, Lock, Phone, User, Eye, EyeOff } from 'lucide-react'

type AuthMode = 'signin' | 'signup' | 'reset' | 'verified' | 'phone'

export default function AccountPage() {
  const { t } = useTranslation()
  const {
    user,
    loading,
    error,
    signInWithEmail,
    signUpWithEmail,
    signInWithGoogle,
    signInWithGitHub,
    signOut,
    sendEmailVerification,
    sendPasswordReset,
    updatePassword,
    deleteAccount,
    initPhoneAuth,
    signInWithPhone,
    confirmPhoneCode,
  } = useAuth()

  const [mode, setMode] = useState<AuthMode>('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [currentPassword, setCurrentPassword] = useState('')
  const [newPassword, setNewPassword] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [verificationCode, setVerificationCode] = useState('')
  const [verificationId, setVerificationId] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showCurrentPassword, setShowCurrentPassword] = useState(false)
  const [showNewPassword, setShowNewPassword] = useState(false)
  const [phoneAuthInitialized, setPhoneAuthInitialized] = useState(false)
  const [localError, setLocalError] = useState<string | null>(null)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Clear messages when user types
  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value)
    setLocalError(null)
    setSuccessMessage(null)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value)
    setLocalError(null)
  }

  // Sign in with email
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      setLocalError('Please enter email and password')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await signInWithEmail(email, password)
      setSuccessMessage('Signed in successfully')
      setMode('verified')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Sign up with email
  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password || !confirmPassword) {
      setLocalError('Please fill in all fields')
      return
    }
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match')
      return
    }
    if (password.length < 6) {
      setLocalError('Password must be at least 6 characters')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await signUpWithEmail(email, password)
      setSuccessMessage('Account created! Please check your email to verify your address.')
      setMode('verified')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Send password reset
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) {
      setLocalError('Please enter your email')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await sendPasswordReset(email)
      setSuccessMessage('Password reset email sent. Check your inbox.')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Update password
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!currentPassword || !newPassword) {
      setLocalError('Please fill in all fields')
      return
    }
    if (newPassword.length < 6) {
      setLocalError('New password must be at least 6 characters')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await updatePassword(currentPassword, newPassword)
      setSuccessMessage('Password updated successfully')
      setCurrentPassword('')
      setNewPassword('')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Delete account
  const handleDeleteAccount = async () => {
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await deleteAccount()
      setSuccessMessage('Account deleted successfully')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Initialize phone auth
  const handleInitPhoneAuth = async () => {
    if (phoneAuthInitialized) return
    try {
      setLocalError(null)
      await initPhoneAuth('recaptcha-container')
      setPhoneAuthInitialized(true)
    } catch {
      setLocalError('Failed to initialize phone authentication')
    }
  }

  // Send phone verification code
  const handleSendPhoneCode = async () => {
    if (!phoneNumber) {
      setLocalError('Please enter your phone number')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      const vId = await signInWithPhone(phoneNumber)
      if (vId) {
        setVerificationId(vId)
        setSuccessMessage('Verification code sent via SMS')
      }
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Confirm phone code
  const handleConfirmPhoneCode = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!verificationCode || !verificationId) {
      setLocalError('Please enter the verification code')
      return
    }
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await confirmPhoneCode(verificationId, verificationCode)
      setSuccessMessage('Phone number verified successfully')
      setMode('verified')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Send email verification
  const handleSendVerification = async () => {
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await sendEmailVerification()
      setSuccessMessage('Verification email sent. Check your inbox.')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Sign in with OAuth
  const handleOAuthSignIn = async (provider: 'google' | 'github') => {
    setIsSubmitting(true)
    setLocalError(null)
    try {
      if (provider === 'google') {
        await signInWithGoogle()
      } else {
        await signInWithGitHub()
      }
      setSuccessMessage(`Signed in with ${provider === 'google' ? 'Google' : 'GitHub'}`)
      setMode('verified')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Sign out
  const handleSignOut = async () => {
    setIsSubmitting(true)
    setLocalError(null)
    try {
      await signOut()
      setMode('signin')
      setSuccessMessage('Signed out successfully')
    } catch {
      // Error handled by AuthContext
    } finally {
      setIsSubmitting(false)
    }
  }

  // Render loading state
  if (loading) {
    return (
      <section className="p-4 md:p-6 max-w-md mx-auto">
        <div className="rounded-lg border p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-primary border-t-transparent mx-auto mb-4"></div>
          <p className="text-secondary">Loading authentication...</p>
        </div>
      </section>
    )
  }

  return (
    <section className="p-4 md:p-6 max-w-md mx-auto">
      <h1 className="mb-6 text-2xl font-bold text-center">{t('account.title')}</h1>

      {/* Global error from AuthContext */}
      {error && (
        <div className="mb-4 p-3 rounded bg-red-50 text-red-700 text-sm" role="alert">
          {error}
        </div>
      )}

      {/* Local error */}
      {localError && (
        <div className="mb-4 p-3 rounded bg-red-50 text-red-700 text-sm" role="alert">
          {localError}
        </div>
      )}

      {/* Success message */}
      {successMessage && (
        <div className="mb-4 p-3 rounded bg-green-50 text-green-700 text-sm" role="status">
          {successMessage}
        </div>
      )}

      {/* Authenticated User View */}
      {user ? (
        <Card className="space-y-6">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary/10 p-2">
              <User className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">{user.displayName || user.email || 'User'}</p>
              <p className="text-sm text-secondary">{user.email}</p>
            </div>
          </div>

          {/* Email verification status */}
          {!user.emailVerified && (
            <div className="p-3 rounded bg-yellow-50 border border-yellow-200">
              <p className="text-sm text-yellow-800 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> Email not verified
              </p>
              <Button variant="secondary" className="mt-2 w-full" onClick={handleSendVerification} disabled={isSubmitting}>
                {isSubmitting ? 'Sending...' : 'Send Verification Email'}
              </Button>
            </div>
          )}

          <div className="border-t pt-4 space-y-4">
            <h3 className="font-medium">Account Settings</h3>

            <div className="space-y-3">
              <h4 className="text-sm font-medium">Change Password</h4>
              <form onSubmit={handleUpdatePassword} className="space-y-2">
                <div>
                  <label className="block text-xs font-medium mb-1">Current Password</label>
                  <div className="relative">
                    <Input
                      type={showCurrentPassword ? 'text' : 'password'}
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Current password"
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                      onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                    >
                      {showCurrentPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1">New Password</label>
                  <div className="relative">
                    <Input
                      type={showNewPassword ? 'text' : 'password'}
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="New password (min 6 characters)"
                      disabled={isSubmitting}
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Updating...' : 'Update Password'}
                </Button>
              </form>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-medium">Phone Verification</h4>
              <form onSubmit={handleConfirmPhoneCode} className="space-y-2">
                {!phoneAuthInitialized && (
                  <Button variant="secondary" type="button" onClick={handleInitPhoneAuth} className="w-full" disabled={isSubmitting}>
                    Initialize Phone Authentication
                  </Button>
                )}
                {phoneAuthInitialized && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">Phone Number</label>
                      <Input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        disabled={isSubmitting}
                      />
                    </div>
                    <Button type="button" variant="secondary" className="w-full" onClick={handleSendPhoneCode} disabled={isSubmitting || !phoneNumber}>
                      {isSubmitting ? 'Sending...' : 'Send Verification Code'}
                    </Button>
                    <div>
                      <label className="block text-xs font-medium mb-1">Verification Code</label>
                      <Input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="6-digit code"
                        disabled={isSubmitting}
                        maxLength={6}
                      />
                    </div>
                    <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting || !verificationCode}>
                      {isSubmitting ? 'Verifying...' : 'Verify Code'}
                    </Button>
                  </>
                )}
              </form>
            </div>

            <div className="border-t pt-4 space-y-3">
              <h4 className="text-sm font-medium text-red-600">Danger Zone</h4>
              <p className="text-xs text-secondary">
                Deleting your account will permanently remove all your data including learning sessions.
              </p>
              <Button
                variant="secondary"
                className="w-full bg-red-50 text-red-600 hover:bg-red-100 border-red-200"
                onClick={handleDeleteAccount}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Deleting...' : 'Delete Account'}
              </Button>
            </div>

            <div className="border-t pt-4">
              <Button
                variant="secondary"
                className="w-full"
                onClick={handleSignOut}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Signing out...' : 'Sign Out'}
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        /* Unauthenticated Views */
        <>
          {/* Sign In Form */}
          {mode === 'signin' && (
            <Card className="space-y-4">
              <h2 className="text-lg font-medium text-center">Sign In</h2>

              <form onSubmit={handleSignIn} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="signin-email">Email</label>
                  <Input
                    id="signin-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="signin-password">Password</label>
                  <div className="relative">
                    <Input
                      id="signin-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password"
                      disabled={isSubmitting}
                      autoComplete="current-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Signing in...' : 'Sign In'}
                </Button>
              </form>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-2 bg-surface text-secondary">Or continue with</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="secondary"
                  onClick={() => handleOAuthSignIn('google')}
                  disabled={isSubmitting}
                >
                  <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </Button>
                <Button
                  variant="secondary"
                  onClick={() => handleOAuthSignIn('github')}
                  disabled={isSubmitting}
                >
                  <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.579v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  GitHub
                </Button>
              </div>

              <p className="text-center text-sm text-secondary mt-4">
                Don&apos;t have an account?{' '}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => { setMode('signup'); setLocalError(null); setSuccessMessage(null); }}
                >
                  Sign up
                </button>
              </p>
              <p className="text-center text-sm text-secondary">
                Forgot password?{' '}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => { setMode('reset'); setLocalError(null); setSuccessMessage(null); }}
                >
                  Reset password
                </button>
              </p>
            </Card>
          )}

          {/* Sign Up Form */}
          {mode === 'signup' && (
            <Card className="space-y-4">
              <h2 className="text-lg font-medium text-center">Create Account</h2>

              <form onSubmit={handleSignUp} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="signup-email">Email</label>
                  <Input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="signup-password">Password</label>
                  <div className="relative">
                    <Input
                      id="signup-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Password (min 6 characters)"
                      disabled={isSubmitting}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="signup-confirm">Confirm Password</label>
                  <div className="relative">
                    <Input
                      id="signup-confirm"
                      type={showPassword ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Confirm password"
                      disabled={isSubmitting}
                      autoComplete="new-password"
                    />
                    <button
                      type="button"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary hover:text-foreground"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Creating account...' : 'Create Account'}
                </Button>
              </form>

              <p className="text-center text-sm text-secondary">
                Already have an account?{' '}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => { setMode('signin'); setLocalError(null); setSuccessMessage(null); }}
                >
                  Sign in
                </button>
              </p>
            </Card>
          )}

          {/* Password Reset Form */}
          {mode === 'reset' && (
            <Card className="space-y-4">
              <h2 className="text-lg font-medium text-center">Reset Password</h2>
              <p className="text-sm text-secondary text-center">
                Enter your email and we&apos;ll send you a link to reset your password.
              </p>

              <form onSubmit={handlePasswordReset} className="space-y-3">
                <div>
                  <label className="block text-xs font-medium mb-1" htmlFor="reset-email">Email</label>
                  <Input
                    id="reset-email"
                    type="email"
                    value={email}
                    onChange={handleEmailChange}
                    placeholder="you@example.com"
                    disabled={isSubmitting}
                    autoComplete="email"
                  />
                </div>
                <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Send Reset Link'}
                </Button>
              </form>

              <p className="text-center text-sm text-secondary">
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => { setMode('signin'); setLocalError(null); setSuccessMessage(null); }}
                >
                  Back to sign in
                </button>
              </p>
            </Card>
          )}

          {/* Verification notice */}
          {mode === 'verified' && !user && (
            <Card className="space-y-4 text-center">
              <CheckCircle className="w-12 h-12 text-green-500 mx-auto" />
              <h2 className="text-lg font-medium">Check your email</h2>
              <p className="text-secondary">
                We&apos;ve sent a verification email to <strong>{email}</strong>.
                Please check your inbox and click the link to verify your account.
              </p>
              <Button variant="primary" onClick={() => { setMode('signin'); setEmail(''); setPassword(''); setLocalError(null); setSuccessMessage(null); }}>
                Back to Sign In
              </Button>
            </Card>
          )}

          {/* Phone Auth (standalone, not shown when user exists) */}
          {mode === 'phone' && !user && (
            <Card className="space-y-4">
              <h2 className="text-lg font-medium text-center">Phone Verification</h2>
              <form onSubmit={handleConfirmPhoneCode} className="space-y-3">
                {!phoneAuthInitialized && (
                  <Button variant="secondary" type="button" onClick={handleInitPhoneAuth} className="w-full" disabled={isSubmitting}>
                    Initialize Phone Authentication
                  </Button>
                )}
                {phoneAuthInitialized && (
                  <>
                    <div>
                      <label className="block text-xs font-medium mb-1">Phone Number</label>
                      <Input
                        type="tel"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder="+1 (555) 123-4567"
                        disabled={isSubmitting}
                      />
                    </div>
                    <Button type="button" variant="secondary" className="w-full" onClick={handleSendPhoneCode} disabled={isSubmitting || !phoneNumber}>
                      {isSubmitting ? 'Sending...' : 'Send Verification Code'}
                    </Button>
                    <div>
                      <label className="block text-xs font-medium mb-1">Verification Code</label>
                      <Input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        placeholder="6-digit code"
                        disabled={isSubmitting}
                        maxLength={6}
                      />
                    </div>
                    <Button type="submit" variant="primary" className="w-full" disabled={isSubmitting || !verificationCode}>
                      {isSubmitting ? 'Verifying...' : 'Verify Code'}
                    </Button>
                  </>
                )}
              </form>

              <p className="text-center text-sm text-secondary">
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => { setMode('signin'); setLocalError(null); setSuccessMessage(null); }}
                >
                  Back to sign in
                </button>
              </p>
            </Card>
          )}
        </>
      )}
    </section>
  )
}