import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/shop'

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink('Hello, I saw your jewellery online and would like to enquire.')}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 flex items-center gap-2 rounded-full bg-primary px-5 py-3.5 text-primary-foreground shadow-lg shadow-primary/25 transition-transform hover:scale-105"
    >
      <MessageCircle className="size-4" aria-hidden="true" />
      <span className="text-[0.68rem] tracking-widest-caps">WhatsApp</span>
    </a>
  )
}
