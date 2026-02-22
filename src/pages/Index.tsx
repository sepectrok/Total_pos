import { Layout } from "@/components/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { BenefitsSection } from "@/components/home/BenefitsSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";

import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FinalCTA } from "@/components/home/FinalCTA";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <BenefitsSection />
      <HowItWorksSection />
      
      <TestimonialsSection />
      <FinalCTA />
    </Layout>
  );
};

export default Index;
