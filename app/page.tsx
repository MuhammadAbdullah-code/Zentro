import Image from "next/image";
import Link from "next/link";
import {
  Phone,
  MessageCircle,
  Utensils,
  ShoppingBasket,
  Package,
  ArrowRight,
  Clock,
  ShieldCheck,
  Smartphone,
  CheckCircle2,
  MapPin,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ZENTRO_CONTACT } from "@/lib/constants";

const DELIVERABLES = [
  {
    icon: Utensils,
    title: "Food & Meals",
    description:
      "Hot meals picked up fresh from your favorite local restaurants and cafés.",
  },
  {
    icon: ShoppingBasket,
    title: "Groceries & Essentials",
    description:
      "Daily store items, fresh produce, and household necessities delivered fast.",
  },
  {
    icon: Package,
    title: "Parcels & Errands",
    description:
      "Safe, same-day local pickup and drop-off for urgent packages across your area.",
  },
];

const STEPS = [
  {
    num: "01",
    title: "Call or WhatsApp Us",
    description:
      "Send your pickup location, item details, and drop-off address.",
  },
  {
    num: "02",
    title: "Rider Assigned",
    description: "A nearby ZENTRO rider collects and verifies your order.",
  },
  {
    num: "03",
    title: "Doorstep Delivery",
    description: "Fast, careful handoff right at your door.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-white bg-grid-subtle">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[520px] rounded-full bg-[#E6F4F1]/80 blur-3xl"
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full bg-[#E6F4F1] text-[#134247] px-4 py-1.5 text-xs font-bold tracking-wider uppercase">
                  <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
                  LOCAL ON-DEMAND DELIVERY
                </span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#134247] tracking-tight leading-[1.08]">
                  Your Order. <br className="hidden sm:inline" />
                  Our Priority.
                </h1>
              </Reveal>

              <Reveal delay={140}>
                <p className="text-base sm:text-lg text-[#475569] max-w-xl leading-relaxed">
                  Anything. Anywhere. Anytime. Fast, reliable local delivery for
                  food, groceries, and everyday parcels—straight to your
                  doorstep.
                </p>
              </Reveal>

              <Reveal delay={200}>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={ZENTRO_CONTACT.whatsappOrderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3.5 shadow-soft transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp Us
                  </a>
                  <a
                    href={ZENTRO_CONTACT.primaryPhoneTel}
                    className="inline-flex items-center gap-2.5 rounded-xl border-2 border-[#134247] text-[#134247] hover:bg-[#134247] hover:text-white font-semibold px-6 py-3.5 transition-all duration-200"
                  >
                    <Phone className="w-4 h-4" />
                    Call {ZENTRO_CONTACT.primaryPhone}
                  </a>
                </div>
              </Reveal>

              <Reveal delay={260}>
                <div className="flex flex-wrap items-center gap-6 pt-3 text-xs font-medium text-[#475569]">
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#0D9488]" />
                    Rapid Local Dispatch
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#0D9488]" />
                    Verified Riders
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-[#0D9488]" />
                    Doorstep Handoff
                  </span>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 relative">
              <Reveal delay={160}>
                <div className="relative rounded-2xl overflow-hidden shadow-float border border-[#E2E8F0] bg-[#E6F4F1]">
                  <Image
                    src="/images/hero-rider.jpg"
                    alt="ZENTRO motorcycle delivery rider handing a kraft parcel bag at a sunlit doorstep"
                    width={1152}
                    height={864}
                    priority
                    className="w-full h-auto object-cover"
                  />
                </div>

                <div className="hidden sm:flex items-center gap-3 bg-white/95 backdrop-blur-md border border-[#E2E8F0] rounded-2xl px-4 py-3 shadow-float absolute -bottom-5 -left-5 animate-float-slow">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#134247]">
                      Instant WhatsApp Dispatch
                    </p>
                    <p className="text-[11px] text-[#475569]">
                      No app download required today
                    </p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F9FAF9] py-20 border-y border-[#E2E8F0]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#134247]">
                What We Deliver
              </h2>
              <p className="text-[#475569] text-base">
                Reliable local pickup and doorstep drop-off tailored to your
                everyday routine.
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DELIVERABLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={idx * 90}>
                  <div className="h-full bg-white rounded-2xl border border-[#E2E8F0] p-7 shadow-card hover:shadow-soft hover:-translate-y-1 transition-all duration-300 flex flex-col">
                    <div className="w-14 h-14 rounded-2xl bg-[#E6F4F1] text-[#0D9488] flex items-center justify-center mb-5">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-heading text-xl font-bold text-[#134247] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed flex-1">
                      {item.description}
                    </p>
                    <Link
                      href="/services"
                      className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0D9488] hover:text-[#134247] transition-colors"
                    >
                      Explore service
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
              <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-[#134247]">
                How It Works Today
              </h2>
              <p className="text-[#475569] text-base">
                Three effortless steps—no account creation or checkout forms
                needed.
              </p>
            </div>
          </Reveal>

          <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              aria-hidden="true"
              className="hidden md:block absolute top-7 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-[#E6F4F1] via-[#0D9488]/40 to-[#E6F4F1]"
            />

            {STEPS.map((step, idx) => (
              <Reveal key={step.num} delay={idx * 100}>
                <div className="relative bg-white rounded-2xl border border-[#E2E8F0] p-7 text-center shadow-card hover:border-[#0D9488]/50 transition-colors">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#134247] text-white font-heading font-extrabold text-lg flex items-center justify-center shadow-soft mb-5 ring-4 ring-[#E6F4F1]">
                    {step.num}
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#134247] mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[#475569] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#134247] hover:text-[#0D9488] transition-colors"
            >
              See full step-by-step guide
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-white pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl bg-[#134247] text-white p-8 sm:p-12 lg:p-14 shadow-float">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 w-96 h-96 rounded-full bg-[#0D9488]/30 blur-3xl"
              />

              <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-7 space-y-5">
                  <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                    COMING SOON
                  </span>
                  <h2 className="font-heading text-3xl sm:text-4xl font-extrabold leading-tight">
                    The ZENTRO App Is in Progress
                  </h2>
                  <p className="text-white/80 text-base max-w-xl leading-relaxed">
                    Soon you&apos;ll be able to browse, order, and track every
                    delivery in real time from one place. Until launch, reach us
                    directly via Call or WhatsApp.
                  </p>
                  <div className="pt-2">
                    <Link
                      href="/mobile-app"
                      className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3 text-sm transition-all hover:-translate-y-0.5"
                    >
                      <Smartphone className="w-4 h-4" />
                      Preview Upcoming App
                    </Link>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-5 space-y-4">
                    <div className="flex items-center justify-between text-xs text-white/80">
                      <span className="font-semibold text-[#5EEAD4]">
                        LIVE TRACKING PREVIEW
                      </span>
                      <span>In Development</span>
                    </div>
                    <div className="bg-white text-[#1E293B] rounded-xl p-4 space-y-3 shadow-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-[#134247]">
                          Rider En Route
                        </span>
                        <span className="text-[11px] font-semibold bg-[#E6F4F1] text-[#0D9488] px-2.5 py-0.5 rounded-full">
                          On Time
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#E6F4F1] overflow-hidden">
                        <div className="h-full w-2/3 bg-[#0D9488] rounded-full" />
                      </div>
                      <p className="text-xs text-[#475569]">
                        Pickup verified • Heading straight to your doorstep
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-[#F9FAF9] py-20 border-t border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="bg-white rounded-3xl border border-[#E2E8F0] overflow-hidden shadow-soft grid grid-cols-1 lg:grid-cols-12 items-center">
              <div className="lg:col-span-7 p-8 sm:p-12 space-y-5">
                <span className="inline-block rounded-full bg-[#E6F4F1] text-[#134247] px-3.5 py-1 text-xs font-bold tracking-wider uppercase">
                  RIDER NETWORK
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-extrabold text-[#134247]">
                  Want to Ride with ZENTRO?
                </h2>
                <p className="text-[#475569] text-sm sm:text-base leading-relaxed max-w-xl">
                  Join our local on-call rider network. Requirements: Original
                  CNIC, valid driving license, motorcycle, and helmet.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <a
                    href={ZENTRO_CONTACT.whatsappRiderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0f766e] text-white font-semibold px-6 py-3 text-sm transition-all hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Apply on WhatsApp
                  </a>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-[#E2E8F0] hover:border-[#134247] text-[#134247] font-semibold px-5 py-3 text-sm transition-colors"
                  >
                    Contact Details
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 h-full min-h-[260px] relative">
                <Image
                  src="/images/rider-network.jpg"
                  alt="Local ZENTRO delivery rider with motorcycle and dark teal helmet"
                  width={1152}
                  height={864}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
