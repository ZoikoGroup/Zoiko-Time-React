import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";

import PromoBar from "./components/PromoBar";
import BlackFridayHero from "./components/BlackFridayHero";
import PlatformFeatures from "./components/PlatformFeatures";
import BlackFridayPricing from "./components/BlackFridayPricing";
import AssuranceLifecycle from "./components/AssuranceLifecycle";
import TrackTimeSection from "./components/TrackTimeSection";
import Testimonials from "./components/Testimonials";
import BlackFridayFaq from "./components/BlackFridayFaq";
import FeaturedQuote from "./components/FeaturedQuote";
import OfferCountdown from "./components/OfferCountdown";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Time Management Software Offer: Save 30% | ZoikoTime",
  description:
    "Get 30% off your first 6 months with ZoikoTime. Explore the offer and discover time management solutions for your business.",
};

export default function Page() {
  return (
    <div className={`${manrope.variable} ${inter.variable} bf-type bg-[#070f1d] text-white`}>
      <PromoBar />
      <BlackFridayHero />
      <PlatformFeatures />
      <BlackFridayPricing />
      <AssuranceLifecycle />
      <TrackTimeSection />
      <Testimonials />
      <BlackFridayFaq />
      <FeaturedQuote />
      <OfferCountdown />
    </div>
  );
}
