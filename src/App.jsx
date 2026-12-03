import { useEffect } from 'react'
import { site, isSet } from './config/site'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Services from './components/Services'
import Process from './components/Process'
import WhyMe from './components/WhyMe'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

export default function App() {
  // Adds the canonical link and structured data once a real site address is set in .env
  useEffect(() => {
    if (!site.siteUrl) return undefined

    const canonical = document.createElement('link')
    canonical.rel = 'canonical'
    canonical.href = `${site.siteUrl}/`
    document.head.appendChild(canonical)

    const sameAs = [site.linkedin, site.githubPersonal, site.githubBrand].filter(isSet)
    const schema = document.createElement('script')
    schema.type = 'application/ld+json'
    schema.text = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: site.name,
      jobTitle: site.title,
      url: `${site.siteUrl}/`,
      address: { '@type': 'PostalAddress', addressLocality: 'Karachi', addressCountry: 'PK' },
      worksFor: { '@type': 'Organization', name: site.brand },
      ...(sameAs.length ? { sameAs } : {}),
    })
    document.head.appendChild(schema)

    return () => {
      canonical.remove()
      schema.remove()
    }
  }, [])

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Services />
        <Process />
        <WhyMe />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  )
}
