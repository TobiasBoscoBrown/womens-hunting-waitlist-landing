import { BRAND } from '../data/brand'
import { IMAGES } from '../data/images'
import Reveal from './Reveal'

const PIECES = [
  {
    name: 'The Field Jacket',
    caption: 'A quiet, weather-ready shell cut for movement and warmth.',
    image: IMAGES.fieldJacket,
  },
  {
    name: 'The Base Layer',
    caption: 'Soft, breathable, and built for the long, still hours.',
    image: IMAGES.baseLayer,
  },
  {
    name: 'The All-Season Pant',
    caption: 'Durable and considered, from opening dawn to last light.',
    image: IMAGES.allSeasonPant,
  },
]

export default function Collection() {
  return (
    <section className="bg-sand/40 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.28em] text-clay">
            The first collection
          </p>
          <h2 className="mx-auto mt-6 max-w-2xl font-serif text-3xl font-light leading-[1.2] text-ink sm:text-4xl">
            A considered debut — three essentials to begin with.
          </h2>
          <p className="mt-4 font-sans text-sm uppercase tracking-[0.2em] text-umber/80">
            Coming {BRAND.launchSeason}
          </p>
        </Reveal>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 md:grid-cols-3 md:gap-6">
          {PIECES.map((piece, i) => (
            <Reveal key={piece.name} delay={i * 0.1}>
              <figure className="group">
                <div className="overflow-hidden rounded-sm bg-sand">
                  <img
                    src={piece.image}
                    alt={piece.name}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <figcaption className="mt-5">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-serif text-xl text-ink">{piece.name}</h3>
                    <span className="font-sans text-[0.65rem] uppercase tracking-[0.2em] text-clay">
                      {BRAND.launchSeason}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-sm font-light leading-relaxed text-ink/65">
                    {piece.caption}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
