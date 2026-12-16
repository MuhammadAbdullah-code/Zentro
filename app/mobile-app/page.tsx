import type { Metadata } from "next";
import {
  MapPin,
  Clock,
  ShieldCheck,
  Bell,
  MessageCircle,
  Phone,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ZENTRO_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Mobile App (Coming Soon) — ZENTRO",
  description:
    "The ZENTRO Mobile App is in progress. Soon you will be able to browse, order, and track every delivery in real time.",
};

const FEATURES = [
  {
    icon: MapPin,
    title: "Real-Time Rider Tracking",
    desc: "Follow your rider from pickup to doorstep on a live map.",
  },
  {
    icon: Clock,
    title: "One-Tap Reordering",
    desc: "Save your go-to local spots and everyday delivery addresses.",
  },
  {
    icon: Bell,
    title: "Instant Status Alerts",
    desc: "Get notified the moment your order is picked up and arriving.",
  },
  {
    icon: ShieldCheck,
    title: "Verified Delivery Handoff",
    desc: "Clear rider profiles and reliable support built right in.",
  },
];

export default function MobileAppPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#134247] text-white py-20 relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-0 w-96 h-96 rounded-full bg-[#0D9488]/25 blur-3xl"
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-5 relative">
          <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            COMING SOON
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold">
            The ZENTRO App Is in Progress
          </h1>
          <p className="text-white/80 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Soon you&apos;ll be able to browse, order, and track every delivery
            in real time from one place. Until launch, reach us directly via
            Call or WhatsApp.
          </p>
          <div className="pt-3 flex flex-wrap justify-center gap-4">
            <a
              href={ZENTRO_CONTACT.whatsappOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3.5 text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              Order via WhatsApp Today
            </a>
            <a
              href={ZENTRO_CONTACT.primaryPhoneTel}
              className="inline-flex items-center gap-2 rounded-xl border border-white/40 hover:bg-white hover:text-[#134247] text-white font-semibold px-6 py-3.5 text-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {ZENTRO_CONTACT.primaryPhone}
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-[#F9FAF9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <h2 className="font-heading text-3xl font-extrabold text-[#134247]">
              What&apos;s Coming to Your Phone
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feat, idx) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={idx * 80}>
                  <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-6 shadow-card">
                    <div className="w-12 h-12 rounded-xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-heading text-lg font-bold text-[#134247] mb-2">
                      {feat.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">
                      {feat.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
