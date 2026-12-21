import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../content/siteConfig';

export function WhatsAppFloatingButton() {
  return (
    <div className="fixed bottom-5 right-5 z-50 group">
      <a
        href={getWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white shadow-lg hover:bg-[#1FB858] hover:-translate-y-0.5 transition-all duration-200 focus-visible:outline-2 focus-visible:outline-[#49365F]"
      >
        <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7" aria-hidden="true" />
        <span className="hidden md:block pointer-events-none opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity duration-200 absolute right-full mr-3 px-3 py-1.5 bg-[#261C33] text-[#F5F1E9] text-xs font-medium whitespace-nowrap shadow-md">
          Chat with us on WhatsApp
        </span>
      </a>
    </div>
  );
}
