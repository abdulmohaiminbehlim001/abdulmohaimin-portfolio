import { useEffect, useState } from 'react'
import { motion as Motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Check, X } from 'lucide-react'
import { projects } from '../data/projects'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// Shows the screenshot, or a neutral placeholder until the image file exists.
function Shot({ src, alt, className = '', onOpen }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-1 bg-gradient-to-br from-accent/20 via-bg2 to-accent2/20 p-3 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="text-sm font-medium text-muted">Screenshot preview</span>
        {import.meta.env.DEV && <span className="break-all text-[11px] text-muted/70">Add file: public{src}</span>}
      </div>
    )
  }

  const image = (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={`h-full w-full object-cover object-top ${className}`}
    />
  )

  if (!onOpen) return image
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Enlarge: ${alt}`}
      className="block h-full w-full cursor-zoom-in overflow-hidden"
    >
      {image}
    </button>
  )
}

function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [item, onClose])

  return (
    <AnimatePresence>
      {item && (
        <Motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/85 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.alt}
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image"
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white/10"
          >
            <X size={20} />
          </button>
          <img
            src={item.src}
            alt={item.alt}
            className="max-h-[85vh] max-w-full rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        </Motion.div>
      )}
    </AnimatePresence>
  )
}

function List({ title, items }) {
  return (
    <div>
      <h4 className="text-lg font-semibold">{title}</h4>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted sm:text-base">
            <Check size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Projects() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="projects" className="border-t border-line py-20 sm:py-28">
      <div className="container-x">
        <SectionHeading
          title="Featured Project"
          text="A real website I built from start to finish for a real client."
        />

        {projects.map((p) => (
          <Reveal key={p.id}>
            <article className="glass overflow-hidden rounded-[1.75rem] p-5 sm:p-8 lg:p-10">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-sm font-medium text-accent">{p.category}</p>
                  <h3 className="mt-1 font-heading text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h3>
                </div>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary self-start sm:self-auto">
                  Visit Live Site <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              </div>

              <Motion.div whileHover={{ y: -4 }} transition={{ duration: 0.3 }} className="relative mt-8 pb-10 sm:pb-14">
                <div className="overflow-hidden rounded-xl border border-line bg-bg2 shadow-2xl shadow-black/40">
                  <div className="flex items-center gap-1.5 border-b border-line px-3 py-2.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
                    <span className="ml-3 truncate rounded-md bg-white/[0.05] px-3 py-0.5 text-xs text-muted">
                      {p.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                    </span>
                  </div>
                  <div className="aspect-[16/10]">
                    <Shot src={p.images.desktop} alt={`${p.name} website on desktop`} className="h-full w-full" />
                  </div>
                </div>

                <div className="absolute bottom-0 right-3 w-[24%] min-w-[84px] max-w-[170px] overflow-hidden rounded-[1.2rem] border-[3px] border-[#262a3a] bg-bg shadow-2xl shadow-black/50 sm:right-8">
                  <div className="aspect-[9/19]">
                    <Shot src={p.images.mobile} alt={`${p.name} website on mobile`} className="h-full w-full" />
                  </div>
                </div>
              </Motion.div>

              <div className="mt-6 grid gap-10 lg:grid-cols-2 lg:gap-14">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-lg font-semibold">Overview</h4>
                    <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p.overview}</p>
                  </div>
                  <List title="Project objectives" items={p.objectives} />
                </div>
                <div className="space-y-8">
                  <List title="My role" items={p.role} />
                  <List title="Key features" items={p.features} />
                </div>
              </div>

              <div className="mt-10 border-t border-line pt-8">
                <h4 className="text-lg font-semibold">Technologies used</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li key={t} className="rounded-full border border-line bg-white/[0.04] px-3.5 py-1.5 text-sm">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h4 className="text-lg font-semibold">Gallery</h4>
                <ul className="mt-4 grid gap-4 sm:grid-cols-3">
                  {p.images.gallery.map((g) => (
                    <li key={g.src} className="aspect-[16/10] overflow-hidden rounded-xl border border-line bg-bg2">
                      <Shot src={g.src} alt={g.alt} className="h-full w-full" onOpen={() => setLightbox(g)} />
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}

        <Reveal delay={0.1}>
          <div className="mt-6 rounded-3xl border border-dashed border-white/15 p-6 text-center sm:p-8">
            <h3 className="text-lg font-semibold">More projects coming soon</h3>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted sm:text-base">
              New work from Behlim Innovations will be added here as it is completed.
            </p>
          </div>
        </Reveal>
      </div>

      <Lightbox item={lightbox} onClose={() => setLightbox(null)} />
    </section>
  )
}
