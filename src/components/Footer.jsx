import { site, isSet, whatsappLink } from '../config/site'
import { GithubIcon, LinkedinIcon } from './icons'

const quickLinks = [
  ['home', 'Home'],
  ['about', 'About'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['services', 'Services'],
  ['contact', 'Contact'],
]

function Social({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-muted transition hover:border-accent/60 hover:text-ink"
    >
      {children}
    </a>
  )
}

export default function Footer() {
  const wa = whatsappLink()
  return (
    <footer className="border-t border-line bg-bg2/60 pb-10 pt-14">
      <div className="container-x">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-heading text-xl font-bold">
              {site.shortName}
              <span className="text-gradient">.</span>
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">Building Digital Experiences with {site.brand}</p>
            <p className="mt-1 text-sm text-muted">{site.title} | {site.location}</p>
          </div>

          <nav aria-label="Footer navigation">
            <h2 className="text-sm font-semibold">Quick links</h2>
            <ul className="mt-3 grid grid-cols-2 gap-x-4 md:grid-cols-1">
              {quickLinks.map(([id, label]) => (
                <li key={id}>
                  <a href={`#${id}`} className="inline-flex min-h-[40px] items-center text-sm text-muted transition hover:text-ink">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold">Connect</h2>
            <div className="mt-3 flex flex-wrap gap-3">
              {isSet(site.linkedin) && (
                <Social href={site.linkedin} label="LinkedIn">
                  <LinkedinIcon size={18} />
                </Social>
              )}
              {isSet(site.githubPersonal) && (
                <Social href={site.githubPersonal} label="GitHub (personal)">
                  <GithubIcon size={18} />
                </Social>
              )}
              {isSet(site.githubBrand) && (
                <Social href={site.githubBrand} label={`GitHub (${site.brand})`}>
                  <GithubIcon size={18} />
                </Social>
              )}
            </div>
            {isSet(site.email) && (
              <a href={`mailto:${site.email}`} className="mt-4 inline-flex min-h-[40px] items-center text-sm text-muted transition hover:text-ink">
                {site.email}
              </a>
            )}
            {wa && (
              <a href={wa} target="_blank" rel="noopener noreferrer" className="block min-h-[40px] py-2 text-sm text-muted transition hover:text-ink">
                Message on WhatsApp
              </a>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>Designed &amp; Developed by {site.name}</p>
          <p>© {new Date().getFullYear()} {site.brand}. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
