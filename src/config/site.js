// ============================================================
//  YOUR PERSONAL DETAILS: edit this file only.
//  Anything still containing "YOUR_" is treated as "not set yet"
//  and is automatically hidden from the website.
// ============================================================

export const site = {
  name: 'Abdul Mohaimin Behlim',
  shortName: 'Abdul Mohaimin',
  title: 'MERN Stack Developer',
  brand: 'Behlim Innovations',
  location: 'Karachi, Pakistan',

  // Set in the .env file (VITE_SITE_URL), not here.
  siteUrl: String(import.meta.env.VITE_SITE_URL || '').replace(/\/$/, ''),

  // Professional email address clients will write to.
  email: 'abdulmohaiminbehlim@gmail.com',

  // WhatsApp number: digits only, with country code, no + or spaces.
  // Example for Pakistan: 923001234567
  whatsapp: '923203226307',
  whatsappMessage:
    'Hello Abdul Mohaimin, I visited your portfolio and would like to discuss a website development project.',

  // Full profile links, for example https://www.linkedin.com/in/your-name
  linkedin: 'https://www.linkedin.com/in/abdul-mohaimin-behlim-6581a92a4/',
  githubPersonal: 'https://github.com/abdulmohaiminbehlim001',
  githubBrand: 'https://github.com/behliminnovations',

  // Form endpoint from formspree.io, for example https://formspree.io/f/abcdwxyz
  formspreeEndpoint: 'https://formspree.io/f/xqpqvobz',
}

// True only when a value has really been filled in.
export const isSet = (value) =>
  typeof value === 'string' && value.trim() !== '' && !value.includes('YOUR_')

export const whatsappLink = (text = site.whatsappMessage) => {
  if (!isSet(site.whatsapp)) return null
  const digits = site.whatsapp.replace(/\D/g, '')
  if (digits.length < 8) return null
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
}

export const mailtoLink = (subject = 'Website project inquiry', body = '') => {
  if (!isSet(site.email)) return null
  return `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}
