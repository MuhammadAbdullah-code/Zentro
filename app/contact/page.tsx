import type { Metadata } from "next";
import Image from "next/image";
import { Phone, MessageCircle, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ZENTRO_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact & Rider Recruitment — ZENTRO",
  description:
    "Reach ZENTRO directly by phone or WhatsApp, or apply to join our local on-call rider network.",
};

export default function ContactPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F9FAF9] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            DIRECT DISPATCH
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#134247]">
            Contact ZENTRO
          </h1>
          <p className="text-[#475569] max-w-2xl mx-auto text-base sm:text-lg">
            Reach us directly for food, grocery, and parcel deliveries—or apply
            to ride with our local team.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Reveal>
              <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#134247]">
                  WhatsApp Dispatch
                </h2>
                <p className="text-sm text-[#475569]">
                  Fastest way to send pickup & drop-off details.
                </p>
                <a
                  href={ZENTRO_CONTACT.whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-5 py-2.5 text-sm transition-colors"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#134247]">
                  Primary Phone Line
                </h2>
                <p className="text-sm text-[#475569]">
                  Speak directly with our local dispatch desk.
                </p>
                <a
                  href={ZENTRO_CONTACT.primaryPhoneTel}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#134247] text-[#134247] hover:bg-[#134247] hover:text-white font-semibold px-5 py-2.5 text-sm transition-colors"
                >
                  {ZENTRO_CONTACT.primaryPhone}
                </a>
              </div>
            </Reveal>

            <Reveal delay={180}>
              <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card space-y-4">
                <div className="w-12 h-12 rounded-xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center">
                  <Phone className="w-6 h-6" />
                </div>
                <h2 className="font-heading text-xl font-bold text-[#134247]">
                  Secondary Phone Line
                </h2>
                <p className="text-sm text-[#475569]">
                  Alternate line for orders and rider inquiries.
                </p>
                <a
                  href={ZENTRO_CONTACT.secondaryPhoneTel}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#134247] text-[#134247] hover:bg-[#134247] hover:text-white font-semibold px-5 py-2.5 text-sm transition-colors"
                >
                  {ZENTRO_CONTACT.secondaryPhone}
                </a>
              </div>
            </Reveal>
          </div>

          <Reveal delay={220}>
            <div className="bg-[#F9FAF9] rounded-3xl border border-[#E2E8F0] overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] text-[#134247] px-3.5 py-1 text-xs font-bold uppercase tracking-wider">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  RIDER RECRUITMENT
                </div>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#134247]">
                  Want to Ride with ZENTRO?
                </h2>
                <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
                  Join our local on-call rider network. Requirements: Original
                  CNIC, valid driving license, motorcycle, and helmet.
                </p>
                <a
                  href={ZENTRO_CONTACT.whatsappRiderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3 text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Apply on WhatsApp
                </a>
              </div>
              <div className="lg:col-span-5 h-full min-h-[260px]">
                <Image
                  src="/images/rider-network.jpg"
                  alt="ZENTRO delivery rider standing beside motorcycle"
                  width={1152}
                  height={864}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
