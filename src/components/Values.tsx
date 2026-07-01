import Reveal from './Reveal'

const VALUES = [
  {
    title: 'Designed for performance',
    body: 'Quiet fabrics, warmth where it counts, and freedom to move — tested against real mornings in the field.',
  },
  {
    title: 'Made for women, first',
    body: 'Not adapted or scaled down. Every fit is drawn from the ground up for how women actually hunt.',
  },
  {
    title: 'Rooted in the field',
    body: 'Born from early light, changing seasons, and a deep respect for the quiet places we return to.',
  },
]

export default function Values() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
      <div className="grid gap-12 md:grid-cols-3 md:gap-10">
        {VALUES.map((v, i) => (
          <Reveal key={v.title} delay={i * 0.1}>
            <div className="text-center md:text-left">
              <span className="font-serif text-2xl italic text-clay">
                0{i + 1}
              </span>
              <div className="mx-auto mt-4 h-px w-10 bg-clay/50 md:mx-0" />
              <h3 className="mt-5 font-serif text-2xl font-light text-ink">
                {v.title}
              </h3>
              <p className="mt-3 font-sans text-base font-light leading-relaxed text-ink/70">
                {v.body}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
