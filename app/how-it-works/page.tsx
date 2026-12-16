import type { Metadata } from "next";
import { MessageCircle, Phone, CheckCircle2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ZENTRO_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "How It Works — ZENTRO Local Delivery",
  description:
    "How to book a local delivery with ZENTRO today via Call or WhatsApp in 3 simple steps.",
};

const STEPS = [
  {
    num: "01",
    title: "Call or WhatsApp Us",
    detail:
      "Send your pickup location, item details, and drop-off address directly to our dispatch line—no app or account required.",
  },
  {
    num: "02",
    title: "Rider Assigned",
    detail:
      "A nearby ZENTRO rider collects and verifies your order, keeping everything secure for transit.",
  },
  {
    num: "03",
    title: "Doorstep Delivery",
    detail:
      "Fast, careful handoff right at your door with clear communication from start to finish.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F9FAF9] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            SIMPLE PROCESS
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#134247]">
            How It Works Today
          </h1>
          <p className="text-[#475569] max-w-2xl mx-auto text-base sm:text-lg">
            While our mobile app is in progress, ordering with ZENTRO takes less
            than a minute via WhatsApp or phone.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          {STEPS.map((step, idx) => (
            <Reveal key={step.num} delay={idx * 90}>
              <div className="bg-white rounded-2xl border border-[#E2E8F0] p-7 sm:p-8 shadow-card flex flex-col sm:flex-row items-start gap-6">
                <div className="w-14 h-14 rounded-2xl bg-[#134247] text-white font-heading font-extrabold text-xl flex items-center justify-center shrink-0 ring-4 ring-[#E6F4F1]">
                  {step.num}
                </div>
                <div className="space-y-2">
                  <h2 className="font-heading text-xl font-bold text-[#134247]">
                    {step.title}
                  </h2>
                  <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                    {step.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={250}>
            <div className="mt-10 rounded-2xl bg-[#E6F4F1] border border-[#0D9488]/20 p-8 space-y-4">
              <div className="flex items-center gap-2 text-[#134247] font-heading font-bold text-lg">
                <CheckCircle2 className="w-5 h-5 text-[#0D9488]" />
                What to Include in Your Message
              </div>
              <p className="text-sm text-[#475569]">
                Share these 3 details so we can dispatch a rider immediately:
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm font-medium text-[#134247]">
                <li className="bg-white rounded-xl px-4 py-3 border border-[#E2E8F0]">
                  1. Pickup Location
                </li>
                <li className="bg-white rounded-xl px-4 py-3 border border-[#E2E8F0]">
                  2. Item Details
                </li>
                <li className="bg-white rounded-xl px-4 py-3 border border-[#E2E8F0]">
                  3. Drop-off Address
                </li>
              </ul>

              <div className="pt-3 flex flex-wrap gap-3">
                <a
                  href={ZENTRO_CONTACT.whatsappOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3 text-sm transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Us Now
                </a>
                <a
                  href={ZENTRO_CONTACT.primaryPhoneTel}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#134247] text-[#134247] hover:bg-[#134247] hover:text-white font-semibold px-6 py-3 text-sm transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  Call {ZENTRO_CONTACT.primaryPhone}
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
