import { Code, Server, Database, Wrench } from 'lucide-react'
import { skillGroups } from '../data/skills'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = { frontend: Code, backend: Server, database: Database, tools: Wrench }

export default function Skills() {
  return (
    <section id="skills" className="border-t border-line bg-bg2/60 py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title="Technologies I Work With"
          text="A focused MERN stack, plus the tools I use to build, manage and deploy real websites."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group, i) => {
            const Icon = icons[group.icon]
            return (
              <Reveal key={group.title} delay={i * 0.06}>
                <article className="group h-full rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-7">
                  <div className="flex items-center gap-4">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/15 text-accent transition group-hover:bg-accent/25">
                      <Icon size={22} aria-hidden="true" />
                    </span>
                    <h3 className="text-xl font-semibold">{group.title}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">{group.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-sm text-ink transition group-hover:border-white/20"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
