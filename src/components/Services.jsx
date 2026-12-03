import { Globe, ShoppingBag, Code, Smartphone, LayoutTemplate, Wrench, ArrowRight } from 'lucide-react'
import { services } from '../data/services'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const icons = {
  globe: Globe,
  shop: ShoppingBag,
  code: Code,
  phone: Smartphone,
  layout: LayoutTemplate,
  wrench: Wrench,
}

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title="Services"
          text="I work with small businesses, shops, brands and startups in Pakistan and around the world. Here is how I can help."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.icon]
            return (
              <Reveal key={s.title} delay={(i % 3) * 0.06}>
                <article className="flex h-full flex-col rounded-3xl border border-line bg-card p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/50 sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-accent/25 to-accent2/25 text-accent">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold leading-snug">{s.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">{s.text}</p>
                  <a
                    href="#contact"
                    className="mt-5 inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-accent transition hover:gap-2.5"
                  >
                    Get a Quote <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
