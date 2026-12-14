import { AgentsSection } from "@/components/home/agents-section";
import { CareerSection } from "@/components/home/career-section";
import { ContactSection } from "@/components/home/contact-section";
import { Hero } from "@/components/home/hero";
import { OthersSection } from "@/components/home/others-section";
import { PersonJsonLd } from "@/components/home/person-json-ld";
import { SkillsSection } from "@/components/home/skills-section";
import { StepsSection } from "@/components/home/steps-section";
import { SiteChrome } from "@/components/layout/site-chrome";
import { pageMetadata } from "@/lib/metadata";

export function generateMetadata() {
  return pageMetadata({ path: "/" });
}

export default function HomePage() {
  return (
    <SiteChrome path="/">
      <PersonJsonLd />
      <Hero />
      <AgentsSection />
      <StepsSection />
      <OthersSection />
      <SkillsSection />
      <CareerSection />
      <ContactSection />
    </SiteChrome>
  );
}
