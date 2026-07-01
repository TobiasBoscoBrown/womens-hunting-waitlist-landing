import { useReducedMotion } from 'framer-motion'
import { BRAND } from '../data/brand'
import { IMAGES } from '../data/images'
import Reveal from './Reveal'
import WaitlistForm from './WaitlistForm'

export default function CtaBand() {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden px-6 py-28 text-center sm:py-36">
      <div className="absolute inset-0 z-0 bg-ink">
        <img
          src={IMAGES.ctaBand}
          alt="A warm meadow bathed in golden-hour light"
          loading="lazy"
          className={'h-full w-full object-cover ' + (reduce ? '' : 'animate-slow-zoom')}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/55 to-ink/75" />
      </div>

      <Reveal className="relative z-10 mx-auto max-w-2xl">
        <p className="font-sans text-xs uppercase tracking-[0.28em] text-clay/90">
          Early access
        </p>
        <h2 className="mt-6 font-serif text-3xl font-light italic leading-[1.2] text-bone sm:text-4xl md:text-5xl">
          Be first in the field.
        </h2>
        <p className="mx-auto mt-5 max-w-xl font-sans text-base font-light leading-relaxed text-bone/85">
          Join the waitlist for early access to the debut collection, founding-member
          perks, and a first look before we open to everyone this {BRAND.launchSeason}.
        </p>

        <div className="mx-auto mt-10 max-w-lg">
          <WaitlistForm variant="dark" idSuffix="cta" />
        </div>
      </Reveal>
    </section>
  )
}
