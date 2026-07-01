import { useState } from 'react'
import type { FormEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

// ─────────────────────────────────────────────────────────────
// WAITLIST FORM — client-side only.
//
// Submissions are held in local React state (see `useWaitlist`).
// This is intentionally NOT wired to a backend.
//
// TO CONNECT YOUR ESP (Klaviyo or Mailchimp):
// Replace the body of `handleSubmit` below with a fetch/SDK call.
//
//   Klaviyo (client-side list subscribe):
//     await fetch('https://a.klaviyo.com/client/subscriptions/?company_id=YOUR_ID', {
//       method: 'POST',
//       headers: { 'Content-Type': 'application/json', revision: '2024-10-15' },
//       body: JSON.stringify({ data: { type: 'subscription',
//         attributes: { profile: { data: { type: 'profile',
//           attributes: { email } } } },
//         relationships: { list: { data: { type: 'list', id: 'YOUR_LIST_ID' } } } } }),
//     })
//
//   Mailchimp: post `email` to a serverless function / Mailchimp
//   embedded-form action URL (Mailchimp blocks direct browser calls).
//
// On success, keep the same success UI shown below.
// ─────────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

type Variant = 'light' | 'dark'

type WaitlistFormProps = {
  variant?: Variant
  /** id suffix so the two forms on the page have unique input ids */
  idSuffix: string
}

export default function WaitlistForm({ variant = 'light', idSuffix }: WaitlistFormProps) {
  const reduce = useReducedMotion()
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const value = email.trim()

    if (!EMAIL_RE.test(value)) {
      setError('Please enter a valid email address.')
      return
    }

    setError(null)

    // Store submission in local state (ready to swap for Klaviyo/Mailchimp).
    // eslint-disable-next-line no-console
    console.info('[waitlist] captured:', value)

    setSubmitted(true)
  }

  const dark = variant === 'dark'

  const inputBase =
    'w-full rounded-full px-6 py-4 text-base font-sans outline-none transition ' +
    'focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent'
  const inputTheme = dark
    ? 'bg-white/95 text-ink placeholder:text-ink/45 focus:ring-clay'
    : 'bg-white text-ink border border-ink/15 focus:ring-clay'

  const buttonTheme = dark
    ? 'bg-white text-ink hover:bg-bone'
    : 'bg-ember text-bone hover:bg-umber'

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {submitted ? (
          <motion.div
            key="success"
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className={
              'flex items-center gap-3 rounded-full px-6 py-4 ' +
              (dark ? 'bg-white/10 text-bone' : 'bg-moss/10 text-moss')
            }
            role="status"
            aria-live="polite"
          >
            <span
              aria-hidden
              className={
                'flex h-6 w-6 flex-none items-center justify-center rounded-full ' +
                (dark ? 'bg-white text-ink' : 'bg-moss text-bone')
              }
            >
              ✓
            </span>
            <p className="font-sans text-sm leading-snug sm:text-base">
              You’re on the list. Watch your inbox for first access.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            initial={false}
            className="flex flex-col gap-3 sm:flex-row"
            noValidate
          >
            <div className="flex-1">
              <label htmlFor={`email-${idSuffix}`} className="sr-only">
                Email address
              </label>
              <input
                id={`email-${idSuffix}`}
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value)
                  if (error) setError(null)
                }}
                aria-invalid={!!error}
                aria-describedby={error ? `email-error-${idSuffix}` : undefined}
                className={`${inputBase} ${inputTheme}`}
              />
            </div>
            <button
              type="submit"
              className={
                'rounded-full px-8 py-4 font-sans text-sm font-medium uppercase tracking-[0.18em] ' +
                'transition duration-300 hover:-translate-y-0.5 active:translate-y-0 ' +
                buttonTheme
              }
            >
              Join the waitlist
            </button>
          </motion.form>
        )}
      </AnimatePresence>

      {error && !submitted && (
        <p
          id={`email-error-${idSuffix}`}
          className={
            'mt-2 pl-2 font-sans text-sm ' + (dark ? 'text-white/90' : 'text-ember')
          }
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  )
}
