import { Phone, MessageCircle } from "lucide-react";
import { ZENTRO_CONTACT } from "@/lib/constants";

export function MobileStickyBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] px-4 py-2.5 shadow-[0_-6px_20px_rgba(19,66,71,0.08)]">
      <div className="grid grid-cols-2 gap-3">
        <a
          href={ZENTRO_CONTACT.primaryPhoneTel}
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#134247] text-[#134247] font-semibold text-sm py-2.5 active:scale-[0.98] transition-transform"
        >
          <Phone className="w-4 h-4" />
          Call Now
        </a>
        <a
          href={ZENTRO_CONTACT.whatsappOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] text-white font-semibold text-sm py-2.5 shadow-sm active:scale-[0.98] transition-transform"
        >
          <MessageCircle className="w-4 h-4" />
          WhatsApp
        </a>
      </div>
    </div>
  );
}
