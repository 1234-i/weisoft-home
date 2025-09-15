import CTA from "@/components/home/CTA";
import EnterpriseShowcase from "@/components/home/EnterpriseShowcase";

import Feature from "@/components/home/Feature";
import Hero from "@/components/home/Hero";
import Pricing from "@/components/home/Pricing";
import SocialProof from "@/components/home/SocialProof";

import { defaultLocale, getDictionary } from "@/lib/i18n";

export default async function HomeIndex({ lang }: { lang: string }) {
  const langName = lang || defaultLocale;
  const dict = await getDictionary(langName);

  return (
    <>
      {/* Hero Section */}
      <Hero locale={dict.Hero} langName={langName} CTALocale={dict.CTAButton} />
      <SocialProof locale={dict.SocialProof} />

      {/* Enterprise Client Showcase */}
      <EnterpriseShowcase id="Testimonials" langName={langName} locale={dict.EnterpriseShowcase} />

      {/* USP (Unique Selling Proposition) */}
      <Feature id="Features" locale={dict.Feature} langName={langName} />

      {/* Pricing */}
      <Pricing id="solutions" locale={dict.Pricing} langName={langName} />




      {/* CTA (Call to Action) */}
      <CTA locale={dict.CTA} CTALocale={dict.CTAButton} langName={langName} />
    </>
  );
}
