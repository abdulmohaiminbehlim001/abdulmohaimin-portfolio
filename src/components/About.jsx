import { Gem, MousePointerClick, MessagesSquare } from 'lucide-react'
import { site } from '../config/site'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

const principles = [
  { icon: Gem, title: 'Quality', text: 'Clean code and careful details, from layout to loading speed.' },
  { icon: MousePointerClick, title: 'Usability', text: 'Websites that are simple for your customers to understand and use.' },
  { icon: MessagesSquare, title: 'Communication', text: 'Clear updates, so you always know where the project stands.' },
]

export default function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading title="More Than Just Writing Code." />

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-14">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted sm:text-lg">
            <p className="text-ink">
              I’m Abdul Mohaimin, a MERN stack developer who enjoys creating digital experiences that combine thoughtful
              design with practical functionality.
            </p>
            <p>
              I work with modern web technologies, solve real problems and help businesses build a stronger online
              presence. My approach is simple: understand the business first, then build something clean, responsive and
              easy to use.
            </p>
            <p>
              Through {site.brand}, my solo development studio, I build websites that are visually engaging and shaped
              around the needs of each business. My most recent project, Ziva Pari, was built from scratch for a real
              client.
            </p>

            <ul className="grid gap-4 pt-4 sm:grid-cols-3">
              {principles.map(({ icon: Icon, title, text }) => (
                <li key={title} className="rounded-2xl border border-line bg-card/60 p-4">
                  <Icon size={20} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-3 text-base font-semibold text-ink">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{text}</p>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1}>
            <aside className="glass rounded-3xl p-6 sm:p-8">
              <div
                className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent2 font-heading text-xl font-bold text-white"
                aria-hidden="true"
              >
                BI
              </div>
              <h3 className="mt-5 text-xl font-semibold">{site.brand}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                My solo development studio. I design and build websites and web applications for businesses under this
                name.
              </p>
              <dl className="mt-6 divide-y divide-line border-t border-line text-sm">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Studio</dt>
                  <dd className="text-right text-ink">Independent, run by me</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Based in</dt>
                  <dd className="text-right text-ink">{site.location}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Works with</dt>
                  <dd className="text-right text-ink">Clients worldwide</dd>
                </div>
              </dl>
            </aside>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
