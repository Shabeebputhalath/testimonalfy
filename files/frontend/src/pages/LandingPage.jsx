import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DesignPreview,
  FAQ,
  Features,
  Hero,
  HowItWorks,
  Pricing,
  // ProductPreview,
} from '../components/marketing';

export function LandingPage() {
  const { hash } = useLocation();

  useEffect(() => {
    if (!hash) return;
    const sectionId = hash.replace('#', '');
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [hash]);

  return (
    <div>
      <Hero />
      {/* <ProductPreview /> */}
      <HowItWorks />
      <Features />
      <DesignPreview />
      <Pricing />
      <FAQ />
    </div>
  );
}
