import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '../config/site'

export default function WhatsAppButton() {
  const href = whatsappLink()
  if (!href) return null

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-[max(1.25rem,env(safe-area-inset-right))] z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/40 transition hover:scale-105"
    >
      <MessageCircle size={26} aria-hidden="true" />
    </a>
  )
}
