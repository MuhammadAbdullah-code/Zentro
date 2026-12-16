import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["600", "700", "800"],
});

export const metadata: Metadata = {
  title: "ZENTRO — Your Order. Our Priority. | Local On-Demand Delivery",
  description:
    "Anything. Anywhere. Anytime. Fast, reliable local delivery for food, groceries, and everyday parcels—straight to your doorstep.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jakarta.variable}`}>
      <body className="font-sans bg-white text-[#1E293B] antialiased selection:bg-[#E6F4F1] selection:text-[#134247]">
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <MobileStickyBar />
      </body>
    </html>
  );
}
