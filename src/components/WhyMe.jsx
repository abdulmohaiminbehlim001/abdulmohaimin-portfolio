import { Check, ArrowRight } from 'lucide-react'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const reasons = [
  { title: 'Clear communication', text: 'You always know where the project stands and what happens next.' },
  { title: 'Attention to detail', text: 'Spacing, alignment and small interactions get proper care.' },
  { title: 'Responsive development', text: 'Every site is built to work on phones, tablets and desktops.' },
  { title: 'Clean, maintainable code', text: 'Organised code that is easy to understand, update and extend.' },
  { title: 'Focus on user experience', text: 'Simple layouts that make the next step obvious to your visitors.' },
  { title: 'Understanding your business', text: 'I ask about your goals and customers before I build anything.' },
  { title: 'Respect for deadlines', text: 'Timelines are agreed before work starts, and I work to keep them.' },
]

export default function WhyMe() {
  return (
    <section id="why" className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title="Why Work With Me"
          text="Working with one developer means you talk directly to the person building your website."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={(i % 4) * 0.05}>
              <article className="h-full rounded-2xl border border-line bg-card p-5">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/15 text-accent">
                  <Check size={16} aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-base font-semibold">{r.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{r.text}</p>
              </article>
            </Reveal>
          ))}
          <Reveal delay={0.2}>
            <a
              href="#contact"
              className="group flex h-full min-h-[150px] flex-col justify-between rounded-2xl bg-gradient-to-br from-accent to-accent2 p-5 text-white transition hover:-translate-y-1"
            >
              <span className="font-heading text-lg font-semibold leading-snug">Have a project in mind?</span>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold">
                Get a Quote <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden="true" />
              </span>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
