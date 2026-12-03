import { motion as Motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { site } from '../config/site'

const headline = [
  { t: 'Building' },
  { t: 'Digital', g: true },
  { t: 'Experiences', g: true },
  { t: 'That' },
  { t: 'Move' },
  { t: 'Businesses', g: true },
  { t: 'Forward.', g: true },
]

// Illustrative card: only real facts about the developer.
const code = [
  [['const ', 'k'], ['developer ', 'v'], ['= {', 'p']],
  [['  name: ', 'p'], ["'Abdul Mohaimin Behlim'", 's'], [',', 'p']],
  [['  role: ', 'p'], ["'MERN Stack Developer'", 's'], [',', 'p']],
  [['  studio: ', 'p'], ["'Behlim Innovations'", 's'], [',', 'p']],
  [['  stack: ', 'p'], ["['React', 'Node.js',", 's']],
  [['    ', 'p'], ["'Express', 'MongoDB']", 's'], [',', 'p']],
  [['  location: ', 'p'], ["'Karachi, Pakistan'", 's'], [',', 'p']],
  [['}', 'p']],
]
const tone = { k: 'text-accent', v: 'text-ink', p: 'text-muted', s: 'text-emerald-300' }

const shapes = [
  { cls: 'left-[6%] top-[22%] h-14 w-14 rounded-2xl', dur: 7 },
  { cls: 'right-[8%] top-[16%] h-20 w-20 rounded-full', dur: 9 },
  { cls: 'bottom-[14%] left-[42%] h-12 w-12 rotate-12 rounded-xl', dur: 8 },
]

export default function Hero() {
  const reduce = useReducedMotion()

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.07, delayChildren: 0.1 } },
  }
  const word = {
    hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 28 },
    show: { opacity: 1, y: 0, transition: { duration: reduce ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] } },
  }
  const fade = (delay) => ({
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6, delay: reduce ? 0 : delay },
  })

  return (
    <section id="home" className="relative isolate overflow-hidden pb-16 pt-28 sm:pb-24 sm:pt-36 lg:flex lg:min-h-screen lg:items-center">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <div className="absolute -top-40 left-1/3 h-[460px] w-[640px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[360px] w-[420px] rounded-full bg-accent2/15 blur-[120px]" />
        {shapes.map((s) => (
          <Motion.div
            key={s.cls}
            className={`absolute border border-white/10 bg-white/[0.03] ${s.cls}`}
            animate={reduce ? undefined : { y: [0, -16, 0], rotate: [0, 8, 0] }}
            transition={{ duration: s.dur, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>

      <div className="container-x grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <Motion.p
            {...fade(0)}
            className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.04] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-muted"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            Independent Developer | {site.brand}
          </Motion.p>

          <Motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="mt-6 font-heading text-[2.7rem] font-bold leading-[1.04] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {headline.map((w) => (
              <Motion.span
                key={w.t}
                variants={word}
                className={`mr-[0.24em] inline-block ${w.g ? 'text-gradient' : ''}`}
              >
                {w.t}
              </Motion.span>
            ))}
          </Motion.h1>

          <Motion.p {...fade(0.7)} className="mt-6 max-w-xl text-base leading-relaxed text-ink/90 sm:text-lg">
            I’m Abdul Mohaimin, a MERN stack developer who builds modern, responsive and user-friendly websites and web
            applications for businesses.
          </Motion.p>
          <Motion.p {...fade(0.8)} className="mt-3 max-w-xl text-base leading-relaxed text-muted">
            From business websites to interactive web applications, I turn ideas into functional digital products.
          </Motion.p>

          <Motion.div {...fade(0.9)} className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="btn btn-primary">
              View My Work <ArrowRight size={18} />
            </a>
            <a href="#contact" className="btn btn-ghost">
              Get a Quote
            </a>
          </Motion.div>

          <Motion.ul {...fade(1)} className="mt-8 flex flex-wrap gap-2" aria-label="Main technologies">
            {['React', 'Node.js', 'Express.js', 'MongoDB'].map((t) => (
              <li key={t} className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-sm text-muted">
                {t}
              </li>
            ))}
          </Motion.ul>
        </div>

        <Motion.div
          {...fade(0.5)}
          className="glass hidden rounded-2xl p-1 shadow-2xl shadow-black/40 lg:block"
          aria-hidden="true"
        >
          <div className="flex items-center gap-2 border-b border-line px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="h-3 w-3 rounded-full bg-white/15" />
            <span className="ml-3 font-mono text-xs text-muted">developer.js</span>
          </div>
          <pre className="overflow-hidden px-5 py-5 font-mono text-[13px] leading-7">
            {code.map((line, i) => (
              <div key={i} className="whitespace-pre">
                {line.map(([text, kind], j) => (
                  <span key={j} className={tone[kind]}>
                    {text}
                  </span>
                ))}
              </div>
            ))}
          </pre>
        </Motion.div>
      </div>
    </section>
  )
}
