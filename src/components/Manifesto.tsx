import { IMAGES } from '../data/images'
import Reveal from './Reveal'

export default function Manifesto() {
  return (
    <section
      id="manifesto"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-32 md:py-40"
    >
      <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
        {/* Photo */}
        <Reveal className="order-2 md:order-1">
          <div className="overflow-hidden rounded-sm">
            <img
              src={IMAGES.manifesto}
              alt="Fog drifting over an autumn valley in the early morning"
              loading="lazy"
              className="aspect-[4/5] w-full object-cover transition-transform duration-[1200ms] hover:scale-[1.03]"
            />
          </div>
        </Reveal>

        {/* Copy */}
        <div className="order-1 md:order-2">
          <Reveal>
            <p className="font-sans text-xs uppercase tracking-[0.28em] text-clay">
              A different kind of hunting brand
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-6 font-serif text-3xl font-light leading-[1.2] text-ink sm:text-4xl md:text-[2.75rem]">
              Built for the field.
              <br />
              Made, at last, for her.
            </h2>
          </Reveal>
          <Reveal delay={0.16}>
            <div className="mt-8 space-y-5 font-sans text-base font-light leading-relaxed text-ink/75">
              <p>
                For too long, women in the field have made do — shrinking men’s
                patterns, layering around gear that was never drawn for them. We
                started with a simple belief: performance and beauty are not a
                trade-off.
              </p>
              <p>
                Every piece is designed around how women actually move, hunt, and
                endure the cold hours before first light. Considered fits.
                Quiet, durable fabrics. Details that earn their place. Apparel
                that feels as intentional as the mornings you spend outdoors.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
