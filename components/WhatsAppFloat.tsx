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
      className="fixed bottom-4 right-4 z-30 inline-flex h-[44px] items-center justify-center gap-2 rounded-full bg-[#0071E3] px-4 text-[14px] font-medium tracking-[-0.016em] text-[#FFFFFF] border border-[#0066CC]/30 transition-colors duration-200 hover:bg-[#0076DF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0071E3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F5F5F7]"
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span className="hidden md:inline whitespace-nowrap">Can we connect? Know more</span>
    </a>
  );
}
