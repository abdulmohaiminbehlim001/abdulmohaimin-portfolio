import { useState } from 'react'
import { Mail, MessageCircle, Send, Check } from 'lucide-react'
import { site, isSet, whatsappLink, mailtoLink } from '../config/site'
import { projectTypes, budgets } from '../data/contact'
import { GithubIcon, LinkedinIcon } from './icons'
import Reveal from './Reveal'

const initialValues = {
  name: '',
  email: '',
  type: '',
  budget: budgets[budgets.length - 1],
  details: '',
  _gotcha: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(v) {
  const errors = {}
  if (v.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!emailPattern.test(v.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!v.type) errors.type = 'Please choose a project type.'
  if (v.details.trim().length < 10) errors.details = 'Please tell me a little about your project (at least 10 characters).'
  return errors
}

const inputClass =
  'w-full rounded-xl border border-line bg-bg2 px-4 py-3 text-base text-ink placeholder:text-muted/60 transition focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/30'

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  )
}

function ContactLink({ href, icon, label, value }) {
  const Icon = icon
  return (
    <li>
      <a
        href={href}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        className="flex min-h-[56px] items-center gap-4 rounded-2xl border border-line bg-card px-4 py-3 transition hover:border-accent/50"
      >
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/15 text-accent">
          <Icon size={20} />
        </span>
        <span className="min-w-0">
          <span className="block text-sm text-muted">{label}</span>
          <span className="block truncate text-base font-medium">{value}</span>
        </span>
      </a>
    </li>
  )
}

export default function Contact() {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | fallback

  const set = (e) => setValues((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const summary =
    `Name: ${values.name}\nEmail: ${values.email}\nProject type: ${values.type}\nBudget: ${values.budget}\n\n${values.details}`
  const waLink = whatsappLink(`Hello Abdul, I would like to discuss a project.\n\n${summary}`)
  const mailLink = mailtoLink(`Project inquiry: ${values.type || 'Website'}`, summary)

  async function onSubmit(e) {
    e.preventDefault()
    if (values._gotcha) return // spam bot filled the hidden field

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    if (!isSet(site.formspreeEndpoint)) {
      setStatus('fallback')
      return
    }

    setStatus('sending')
    try {
      const res = await fetch(site.formspreeEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          projectType: values.type,
          budget: values.budget,
          details: values.details.trim(),
          _subject: `New portfolio inquiry from ${values.name.trim()}`,
          _gotcha: values._gotcha,
        }),
      })
      if (res.ok) {
        setStatus('success')
        setValues(initialValues)
      } else {
        setStatus('error')
      }
    } catch {
      setStatus('error')
    }
  }

  const missing = [
    ['email', site.email],
    ['whatsapp', site.whatsapp],
    ['linkedin', site.linkedin],
    ['githubPersonal', site.githubPersonal],
    ['githubBrand', site.githubBrand],
    ['formspreeEndpoint', site.formspreeEndpoint],
  ]
    .filter(([, value]) => !isSet(value))
    .map(([key]) => key)

  return (
    <section id="contact" className="relative overflow-hidden border-t border-line py-20 sm:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[360px] w-[640px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
        <Reveal>
          <h2 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
            Have an Idea? Let’s Build Something Great.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Have a website project in mind? Tell me about your business and let’s discuss how we can bring your idea to
            life.
          </p>
          <p className="mt-3 text-sm text-muted">I reply to every inquiry as soon as possible.</p>

          <ul className="mt-8 space-y-3">
            {isSet(site.email) && <ContactLink href={`mailto:${site.email}`} icon={Mail} label="Email" value={site.email} />}
            {whatsappLink() && <ContactLink href={whatsappLink()} icon={MessageCircle} label="WhatsApp" value="Chat on WhatsApp" />}
            {isSet(site.linkedin) && <ContactLink href={site.linkedin} icon={LinkedinIcon} label="LinkedIn" value="Abdul Mohaimin Behlim" />}
            {isSet(site.githubPersonal) && <ContactLink href={site.githubPersonal} icon={GithubIcon} label="GitHub" value="Personal projects" />}
            {isSet(site.githubBrand) && <ContactLink href={site.githubBrand} icon={GithubIcon} label="GitHub" value={site.brand} />}
          </ul>

          {import.meta.env.DEV && missing.length > 0 && (
            <p className="mt-6 rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-200">
              Developer note (only visible while developing): these values in src/config/site.js are not filled in yet,
              so they are hidden: {missing.join(', ')}.
            </p>
          )}
        </Reveal>

        <Reveal delay={0.1}>
          <div className="glass rounded-3xl p-5 sm:p-8">
            {status === 'success' ? (
              <div role="status" className="py-8 text-center">
                <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300">
                  <Check size={28} aria-hidden="true" />
                </span>
                <h3 className="mt-5 text-2xl font-semibold">Message sent</h3>
                <p className="mx-auto mt-2 max-w-sm text-muted">
                  Thank you for reaching out. I will read your message and reply to the email address you provided.
                </p>
                <button type="button" className="btn btn-ghost mt-6" onClick={() => setStatus('idle')}>
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-5" aria-label="Project inquiry form">
                <div aria-hidden="true" className="absolute -left-[9999px]">
                  <label htmlFor="website">Leave this field empty</label>
                  <input id="website" name="_gotcha" type="text" tabIndex={-1} autoComplete="off" value={values._gotcha} onChange={set} />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Full name" error={errors.name}>
                    <input id="name" name="name" type="text" autoComplete="name" className={inputClass} value={values.name} onChange={set} aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'name-error' : undefined} />
                  </Field>
                  <Field id="email" label="Email address" error={errors.email}>
                    <input id="email" name="email" type="email" autoComplete="email" className={inputClass} value={values.email} onChange={set} aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'email-error' : undefined} />
                  </Field>
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="type" label="Project type" error={errors.type}>
                    <select id="type" name="type" className={inputClass} value={values.type} onChange={set} aria-invalid={Boolean(errors.type)} aria-describedby={errors.type ? 'type-error' : undefined}>
                      <option value="" disabled>
                        Select a project type
                      </option>
                      {projectTypes.map((t) => (
                        <option key={t} value={t}>
                          {t}
                        </option>
                      ))}
                    </select>
                  </Field>
                  <Field id="budget" label="Estimated budget">
                    <select id="budget" name="budget" className={inputClass} value={values.budget} onChange={set}>
                      {budgets.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </Field>
                </div>

                <Field id="details" label="Project details" error={errors.details}>
                  <textarea id="details" name="details" rows={5} className={`${inputClass} resize-y`} placeholder="Tell me about your business and what you would like to build." value={values.details} onChange={set} aria-invalid={Boolean(errors.details)} aria-describedby={errors.details ? 'details-error' : undefined} />
                </Field>

                {status === 'error' && (
                  <p role="alert" className="rounded-xl border border-red-400/30 bg-red-400/10 p-4 text-sm text-red-200">
                    Your message could not be sent. Please check your internet connection and try again
                    {waLink || mailLink ? ', or contact me directly using the options below.' : '.'}
                  </p>
                )}

                {status === 'fallback' && (
                  <div role="status" className="rounded-xl border border-amber-400/30 bg-amber-400/10 p-4 text-sm text-amber-100">
                    <p>The online form is not connected yet, so nothing has been sent. Please send your message directly using one of these options:</p>
                  </div>
                )}

                <button type="submit" className="btn btn-primary w-full" disabled={status === 'sending'}>
                  {status === 'sending' ? 'Sending...' : (<>Send Message <Send size={17} aria-hidden="true" /></>)}
                </button>

                {(status === 'error' || status === 'fallback') && (waLink || mailLink) && (
                  <div className="flex flex-col gap-3 sm:flex-row">
                    {mailLink && (
                      <a href={mailLink} className="btn btn-ghost flex-1">
                        <Mail size={17} aria-hidden="true" /> Send by email
                      </a>
                    )}
                    {waLink && (
                      <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost flex-1">
                        <MessageCircle size={17} aria-hidden="true" /> Send on WhatsApp
                      </a>
                    )}
                  </div>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
