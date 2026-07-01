import { motion, useReducedMotion } from 'framer-motion'
import { BRAND } from '../data/brand'
import { IMAGES } from '../data/images'
import WaitlistForm from './WaitlistForm'

export default function Hero() {
  const reduce = useReducedMotion()

  return (
    <section className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-6 py-24 text-center">
      {/* Full-bleed photograph */}
      <div className="absolute inset-0 z-0 bg-ink">
        <img
          src={IMAGES.hero}
          alt="Golden light through a misty forest at dawn"
          className={
            'h-full w-full object-cover ' + (reduce ? '' : 'animate-slow-zoom')
          }
          fetchPriority="high"
        />
        {/* Elegant warm gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/40 to-ink/75" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
      </div>

      <motion.div
        initial={reduce ? false : { opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-3xl flex-col items-center"
      >
        {/* Wordmark */}
        <h1 className="font-serif text-4xl font-medium tracking-luxe text-bone sm:text-5xl md:text-6xl">
          {BRAND.name}
        </h1>
        <p className="mt-4 max-w-md font-sans text-[0.7rem] uppercase tracking-[0.28em] text-bone/70 sm:text-xs">
          {BRAND.tagline}
        </p>

        <div className="mt-10 h-px w-16 bg-clay/70" />

        {/* Magnetic headline */}
        <h2 className="mt-10 font-serif text-3xl font-light italic leading-[1.15] text-bone sm:text-4xl md:text-5xl">
          Made for the women
          <br className="hidden sm:block" /> who rise before the sun.
        </h2>

        <p className="mt-6 max-w-xl font-sans text-base font-light leading-relaxed text-bone/85 sm:text-lg">
          A new kind of hunting apparel — designed for performance, made for
          women, and rooted in the quiet beauty of the field.
        </p>

        {/* Primary capture form */}
        <div className="mt-10 w-full max-w-lg">
          <WaitlistForm variant="dark" idSuffix="hero" />
          <p className="mt-4 font-sans text-xs tracking-wide text-bone/60">
            Debut collection arriving {BRAND.launchSeason}. No spam — just first access.
          </p>
        </div>
      </motion.div>

      {/* Scroll cue */}
      <a
        href="#manifesto"
        aria-label="Scroll to learn more"
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-bone/50 p-1.5">
          <span className="h-2 w-1 rounded-full bg-bone/80 animate-scroll-cue" />
        </span>
      </a>
    </section>
  )
}
