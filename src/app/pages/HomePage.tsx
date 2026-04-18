import { HeroSection } from '../components/kidocare/HeroSection';
import { HowItWorks } from '../components/kidocare/HowItWorks';
import { WhyChooseUs } from '../components/kidocare/WhyChooseUs';
import { PricingSection } from '../components/kidocare/PricingSection';
import { EnquirySection } from '../components/kidocare/EnquirySection';
import { FAQSection } from '../components/kidocare/FAQSection';

export function HomePage() {
  return (
    <main>
      <HeroSection />
      <HowItWorks />
      <WhyChooseUs />
      <PricingSection />
      <EnquirySection />
      <FAQSection />
    </main>
  );
}