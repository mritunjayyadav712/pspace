import { useState } from 'react'
import { supabase } from '../lib/supabase'

export default function LoginView() {
  const [mode, setMode] = useState('signin')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')
    setNotice('')
    setLoading(true)

    try {
      if (mode === 'signin') {
        const { error: signInError } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        })
        if (signInError) throw signInError
      } else {
        const { data, error: signUpError } = await supabase.auth.signUp({
          email: email.trim(),
          password,
        })
        if (signUpError) throw signUpError
        if (!data.session) {
          setNotice('Account created. Please check your email to confirm before signing in.')
          setMode('signin')
        }
      }
    } catch (err) {
      setError(err.message || 'Authentication failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-light-surface text-light-on-surface flex items-center justify-center p-gutter-lg">
      <div className="anim-modal-surface w-full max-w-md rounded-xl bg-light-surface-container-lowest border border-light-outline-variant/40 shadow-[0_2px_10px_rgba(26,28,30,0.04)] p-gutter-xl flex flex-col gap-gutter-lg">
        {/* Brand Header */}
        <header className="flex flex-col gap-gutter-sm">
          <div className="flex items-center gap-gutter-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-light-primary" aria-hidden="true" />
            <span className="font-display text-headline-md text-light-on-surface tracking-tight">
              Atelier
            </span>
          </div>
          <h1 className="font-display text-headline-lg text-light-on-surface">
            {mode === 'signin' ? 'Welcome back, Sir' : 'Create your space'}
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {mode === 'signin'
              ? 'Sign in with your email and password to open your personal dashboard.'
              : 'Register an account to sync your tasks and curated lists.'}
          </p>
        </header>

        {error && (
          <div
            role="alert"
            className="rounded bg-light-error-container text-light-on-error-container px-gutter-md py-gutter-sm font-body text-body-sm"
          >
            {error}
          </div>
        )}

        {notice && (
          <div
            role="status"
            className="rounded bg-success-container text-on-success-container px-gutter-md py-gutter-sm font-body text-body-sm"
          >
            {notice}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Email</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                mail
              </span>
              <input
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/60 pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
              />
            </div>
          </label>

          <label className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-lg text-light-on-surface">Password</span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                lock
              </span>
              <input
                type="password"
                required
                minLength={6}
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded bg-light-surface-container-low border border-light-outline-variant/60 pl-9 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:bg-light-surface-container-lowest transition-colors duration-state-change"
              />
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="mt-gutter-xs w-full inline-flex items-center justify-center gap-gutter-sm rounded px-gutter-md py-2.5 bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="font-label text-label-lg">
              {loading
                ? mode === 'signin'
                  ? 'Signing in...'
                  : 'Creating account...'
                : mode === 'signin'
                ? 'Sign In'
                : 'Create Account'}
            </span>
          </button>
        </form>

        <footer className="pt-gutter-md border-t border-light-outline-variant/30 flex items-center justify-between">
          <span className="font-body text-body-sm text-light-on-surface-variant">
            {mode === 'signin' ? 'New to Atelier?' : 'Already have an account?'}
          </span>
          <button
            type="button"
            onClick={() => {
              setMode((prev) => (prev === 'signin' ? 'signup' : 'signin'))
              setError('')
              setNotice('')
            }}
            className="font-label text-label-lg text-light-primary hover:text-light-primary-container transition-colors duration-state-change"
          >
            {mode === 'signin' ? 'Create account' : 'Sign in'}
          </button>
        </footer>
      </div>
    </div>
  )
}
