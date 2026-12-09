import { MessageCircle } from 'lucide-react';
import { buildQuickConnectWhatsAppUrl } from '@/lib/tatvium-utils';

export function WhatsAppFloat() {
  const connectUrl = buildQuickConnectWhatsAppUrl();

  return (
    <a
      href={connectUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Can we connect? Message Tatvium on WhatsApp to know more"
      className="fixed bottom-4 right-4 z-30 inline-flex h-11 sm:h-auto items-center justify-center gap-2 rounded-xl bg-[#12100E]/95 px-3 sm:px-3.5 sm:py-2.5 text-xs font-medium text-[#FAF3E6] border border-[#C98A55]/45 shadow-lg backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C98A55] hover:bg-[#1E1915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C98A55]"
    >
      <MessageCircle className="h-4 w-4 text-[#C98A55] shrink-0" aria-hidden="true" />
      <span className="hidden md:inline whitespace-nowrap">Can we connect? Know more</span>
    </a>
  );
}
