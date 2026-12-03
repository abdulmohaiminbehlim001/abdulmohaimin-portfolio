import { motion as Motion, useReducedMotion } from 'framer-motion'
import { steps } from '../data/process'
import SectionHeading from './SectionHeading'

export default function Process() {
  const reduce = useReducedMotion()

  return (
    <section id="process" className="border-t border-line bg-bg2/60 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading title="How I Work" text="A simple, clear process from your first message to the finished website." />

        <ol className="relative grid gap-4 md:grid-cols-5">
          <Motion.div
            aria-hidden="true"
            className="absolute left-0 right-0 top-[22px] hidden h-px origin-left bg-gradient-to-r from-accent/80 via-accent2/50 to-transparent md:block"
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
          />
          {steps.map((step, i) => (
            <Motion.li
              key={step.title}
              className="relative rounded-2xl border border-line bg-card p-5 md:border-0 md:bg-transparent md:p-0 md:pr-4"
              initial={reduce ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-full border border-accent/60 bg-bg font-heading text-sm font-bold text-accent">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{step.text}</p>
            </Motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
