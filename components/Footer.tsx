import Link from "next/link";
import { Phone, MessageCircle } from "lucide-react";
import { ZentroLogo } from "./ZentroLogo";
import { NAV_LINKS, ZENTRO_CONTACT } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="bg-[#134247] text-white pt-14 pb-24 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b border-white/15">
          <div className="md:col-span-2 space-y-3">
            <ZentroLogo variant="light" showTagline={false} />
            <p className="text-white/80 text-sm max-w-sm leading-relaxed">
              Your Order. Our Priority. Fast, reliable local delivery for food,
              groceries, and everyday parcels straight to your doorstep.
            </p>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#5EEAD4]">
              Explore
            </h3>
            <ul className="space-y-2 text-sm text-white/80">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-[#5EEAD4]">
              Direct Dispatch
            </h3>
            <div className="space-y-2 text-sm text-white/85">
              <a
                href={ZENTRO_CONTACT.primaryPhoneTel}
                className="flex items-center gap-2 hover:text-[#5EEAD4] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5EEAD4]" />
                {ZENTRO_CONTACT.primaryPhone}
              </a>
              <a
                href={ZENTRO_CONTACT.secondaryPhoneTel}
                className="flex items-center gap-2 hover:text-[#5EEAD4] transition-colors"
              >
                <Phone className="w-4 h-4 text-[#5EEAD4]" />
                {ZENTRO_CONTACT.secondaryPhone}
              </a>
              <a
                href={ZENTRO_CONTACT.whatsappOrderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-2 rounded-full bg-[#0D9488] hover:bg-[#0f766e] px-4 py-2 text-xs font-semibold text-white transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/70">
          <p>© 2026 ZENTRO. All rights reserved.</p>
          <p>
            {ZENTRO_CONTACT.primaryPhone} | {ZENTRO_CONTACT.secondaryPhone}
          </p>
        </div>
      </div>
    </footer>
  );
}
