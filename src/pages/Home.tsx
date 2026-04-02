import { Hero } from "../components/home/Hero";
import { SocialProof } from "../components/home/SocialProof";
import { HowItWorks } from "../components/home/HowItWorks";
import { Benefits } from "../components/home/Benefits";
import { CTASection } from "../components/home/CTASection";

export function Home() {
  return (
    <main>
      <Hero />
      <SocialProof />
      <HowItWorks />
      <Benefits />
      <CTASection />
    </main>
  );
}
