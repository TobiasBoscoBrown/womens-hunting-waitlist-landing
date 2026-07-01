import { BRAND } from '../data/brand'

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17.5" cy="6.5" r="1.1" fill="currentColor" />
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden>
      <path
        d="M14 8.5V7c0-.83.67-1.5 1.5-1.5H17V3h-2.2A3.8 3.8 0 0 0 11 6.8V8.5H9V11h2v10h3V11h2.2l.3-2.5H14Z"
        stroke="currentColor"
        strokeWidth="1.3"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-bone px-6 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="hairline mb-12" />
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <div>
            <p className="font-serif text-2xl tracking-luxe text-ink">{BRAND.name}</p>
            <p className="mt-2 font-sans text-xs uppercase tracking-[0.2em] text-ink/50">
              {BRAND.tagline}
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={BRAND.instagram}
              aria-label="Instagram"
              className="text-ink/60 transition hover:text-ember"
            >
              <InstagramIcon />
            </a>
            <a
              href={BRAND.facebook}
              aria-label="Facebook"
              className="text-ink/60 transition hover:text-ember"
            >
              <FacebookIcon />
            </a>
          </div>
        </div>

        <p className="mt-10 text-center font-sans text-xs tracking-wide text-ink/45 md:text-left">
          © 2026 {BRAND.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
