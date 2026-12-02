import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../context/authContextDef'
import { WolfLogo } from '../WolfLogo'

export function AdminLoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMessage(null)

    if (!email.trim() || !password) {
      setErrorMessage('Please enter both your admin email and password.')
      return
    }

    setIsSubmitting(true)
    try {
      await login(email.trim(), password)
    } catch (err: unknown) {
      const detail = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail
      setErrorMessage(detail || 'Invalid credentials or backend API unavailable.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-[#050505] px-4 py-12">
      <div className="pointer-events-none absolute inset-0 wolf-cyber-grid opacity-50" aria-hidden="true" />
      <div className="relative w-full max-w-md rounded-2xl border border-[#1F2937] bg-[#111827]/90 p-7 shadow-[0_0_50px_rgba(49,46,129,0.28)] backdrop-blur-md sm:p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <WolfLogo className="h-9 w-9" />
            <div>
              <p className="font-mono text-base font-bold tracking-wider text-white">
                WOLF <span className="text-[#6366F1]">X</span> CMS
              </p>
              <p className="font-mono text-[11px] text-[#9CA3AF]">
                Restricted Admin Console
              </p>
            </div>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1F2937] bg-[#050505]/70 px-3 py-1.5 text-xs font-medium text-[#9CA3AF] hover:border-[#6366F1]/50 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Site
          </Link>
        </div>

        <div className="mt-6 flex items-center gap-2 rounded-xl border border-[#6366F1]/30 bg-[#312E81]/30 px-3.5 py-2.5 text-xs text-[#818CF8]">
          <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>JWT in-memory + HttpOnly Strict Refresh Cookie</span>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-5" aria-labelledby="admin-login-heading">
          <h1 id="admin-login-heading" className="text-xl font-bold text-white">
            Sign in to Admin CMS
          </h1>

          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-300"
            >
              {errorMessage}
            </div>
          )}

          <div>
            <label htmlFor="admin-email" className="mb-1.5 block text-sm font-medium text-[#E5E7EB]">
              Admin Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="username"
              spellCheck={false}
              enterKeyHint="next"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@wolfx.dev"
              className="wolf-input w-full rounded-xl border border-[#1F2937] bg-[#050505]/85 px-4 py-3 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="mb-1.5 block text-sm font-medium text-[#E5E7EB]">
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                enterKeyHint="done"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="wolf-input w-full rounded-xl border border-[#1F2937] bg-[#050505]/85 py-3 pr-12 pl-4 text-white placeholder-[#6B7280] focus:border-[#6366F1] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute inset-y-0 right-1.5 my-auto flex h-9 w-9 items-center justify-center rounded-lg text-[#9CA3AF] hover:bg-white/5 hover:text-white"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white shadow-[0_0_24px_rgba(99,102,241,0.35)] transition-all hover:bg-[#818CF8] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            {isSubmitting ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
