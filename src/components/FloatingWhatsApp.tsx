import { MessageCircle } from 'lucide-react';
import { WHATSAPP_NUMBER } from '../data/portfolio';
import { COPY, type Lang } from '../data/i18n';

interface FloatingWhatsAppProps {
  lang: Lang;
}

export function FloatingWhatsApp({ lang }: FloatingWhatsAppProps) {
  const t = COPY[lang].whatsappFab;
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(t.message)}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.ariaLabel}
      className="no-print group fixed bottom-5 right-5 z-30 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-navy px-4 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(7,42,45,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-navy-light focus-visible:outline-coral dark:bg-gold dark:text-navy-deep dark:hover:bg-gold-light sm:bottom-6 sm:right-6"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden whitespace-nowrap sm:inline">{t.label}</span>
    </a>
  );
}
