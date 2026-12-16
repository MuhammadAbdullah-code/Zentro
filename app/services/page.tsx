import type { Metadata } from "next";
import {
  Utensils,
  ShoppingBasket,
  Package,
  MessageCircle,
  Phone,
  Check,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ZENTRO_CONTACT } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Services — ZENTRO Local Delivery",
  description:
    "Explore ZENTRO on-demand local delivery services: Food & Meals, Groceries & Essentials, and Parcels & Errands.",
};

const SERVICE_LIST = [
  {
    icon: Utensils,
    title: "Food & Meals",
    summary:
      "Hot meals picked up fresh from your favorite local restaurants and cafés.",
    highlights: [
      "Direct restaurant & café pickup",
      "Insulated bags for temperature care",
      "Fast point-to-point handoff",
    ],
  },
  {
    icon: ShoppingBasket,
    title: "Groceries & Essentials",
    summary:
      "Daily store items, fresh produce, and household necessities delivered fast.",
    highlights: [
      "Supermarket & neighborhood store runs",
      "Careful handling for fragile items",
      "Same-day replenishment at your door",
    ],
  },
  {
    icon: Package,
    title: "Parcels & Errands",
    summary:
      "Safe, same-day local pickup and drop-off for urgent packages across your area.",
    highlights: [
      "Documents, keys, and personal parcels",
      "Verified rider pickup confirmation",
      "Direct doorstep handoff",
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="bg-white">
      <section className="bg-[#F9FAF9] border-b border-[#E2E8F0] py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-4 py-1 text-xs font-bold uppercase tracking-wider">
            OUR SERVICES
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl font-extrabold text-[#134247]">
            What We Deliver
          </h1>
          <p className="text-[#475569] max-w-2xl mx-auto text-base sm:text-lg">
            Anything. Anywhere. Anytime. Choose what you need moved and message
            our dispatch team on WhatsApp or by phone.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
          {SERVICE_LIST.map((service, idx) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} delay={idx * 100}>
                <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-8 shadow-card hover:shadow-soft transition-all flex flex-col">
                  <div className="w-14 h-14 rounded-2xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center mb-6">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-[#134247] mb-3">
                    {service.title}
                  </h2>
                  <p className="text-sm text-[#475569] leading-relaxed mb-6">
                    {service.summary}
                  </p>
                  <ul className="space-y-3 mb-8 flex-1">
                    {service.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2.5 text-sm text-[#1E293B]"
                      >
                        <Check className="w-4 h-4 text-[#0D9488] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={ZENTRO_CONTACT.whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold py-3 px-4 text-sm transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order via WhatsApp
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mt-14">
          <div className="rounded-2xl bg-[#134247] text-white p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="font-heading text-xl font-bold">
                Need an urgent pickup right now?
              </h3>
              <p className="text-white/80 text-sm mt-1">
                Call our dispatch line directly for immediate rider assignment.
              </p>
            </div>
            <a
              href={ZENTRO_CONTACT.primaryPhoneTel}
              className="inline-flex items-center gap-2 rounded-xl bg-white text-[#134247] font-semibold px-6 py-3 text-sm shrink-0 hover:bg-[#E6F4F1] transition-colors"
            >
              <Phone className="w-4 h-4" />
              Call {ZENTRO_CONTACT.primaryPhone}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
