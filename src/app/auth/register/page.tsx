'use client'

import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { useRouter } from 'next/navigation'
import { Box, Loader2, UserPlus } from 'lucide-react'
import { authApi } from '@/services/api'

export default function RegisterPage() {
  const router = useRouter()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')

    if (password.length < 6) {
      setError('Your password must contain at least 6 characters.')
      return
    }

    setIsSubmitting(true)
    try {
      const response = await authApi.register({ firstName, lastName, email, password })
      localStorage.setItem('authToken', response.data.accessToken)
      router.replace('/gallery')
    } catch (requestError: unknown) {
      const message =
        typeof requestError === 'object' &&
        requestError !== null &&
        'response' in requestError &&
        typeof requestError.response === 'object' &&
        requestError.response !== null &&
        'data' in requestError.response &&
        typeof requestError.response.data === 'object' &&
        requestError.response.data !== null &&
        'message' in requestError.response.data
          ? requestError.response.data.message
          : 'Unable to create your account. Please try again.'
      setError(Array.isArray(message) ? message.join(', ') : String(message))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 px-4 py-10 text-white">
      <div className="mx-auto w-full max-w-md">
        <Link href="/" className="mb-10 flex items-center justify-center gap-2 text-xl font-bold">
          <Box className="h-8 w-8 text-blue-400" />
          3D Gallery
        </Link>

        <section className="rounded-2xl border border-slate-700 bg-slate-900/70 p-7 shadow-2xl backdrop-blur sm:p-8">
          <h1 className="text-3xl font-bold">Create your account</h1>
          <p className="mt-2 text-slate-400">Start building your 3D asset collection.</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block text-sm font-medium text-slate-200">
                First name
                <input
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                  type="text"
                  autoComplete="given-name"
                  value={firstName}
                  onChange={(event) => setFirstName(event.target.value)}
                  required
                />
              </label>
              <label className="block text-sm font-medium text-slate-200">
                Last name
                <input
                  className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                  type="text"
                  autoComplete="family-name"
                  value={lastName}
                  onChange={(event) => setLastName(event.target.value)}
                  required
                />
              </label>
            </div>

            <label className="block text-sm font-medium text-slate-200">
              Email address
              <input
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </label>

            <label className="block text-sm font-medium text-slate-200">
              Password <span className="font-normal text-slate-400">(at least 6 characters)</span>
              <input
                className="mt-2 w-full rounded-lg border border-slate-600 bg-slate-800 px-3 py-2.5 text-white outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30"
                type="password"
                autoComplete="new-password"
                minLength={6}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>

            {error && <p className="rounded-lg bg-red-950/60 px-3 py-2 text-sm text-red-300">{error}</p>}

            <button
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-3 font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? <Loader2 className="h-5 w-5 animate-spin" /> : <UserPlus className="h-5 w-5" />}
              {isSubmitting ? 'Creating account…' : 'Create account'}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link className="font-semibold text-blue-400 hover:text-blue-300" href="/auth/login">
              Sign in
            </Link>
          </p>
        </section>
      </div>
    </main>
  )
}
