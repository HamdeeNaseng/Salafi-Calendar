import { HeroSection } from '@/components/HeroSection';
import { CountdownSection } from '@/components/CountdownSection';
import { MonthlyCalendar } from '@/components/MonthlyCalendar';
import { Roadmap } from '@/components/Roadmap';
import { SunnahFasting } from '@/components/SunnahFasting';
import { Footer } from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <HeroSection />
      <CountdownSection />
      <MonthlyCalendar />
      <Roadmap />
      <SunnahFasting />
      <Footer />
    </div>
  );
};

export default Index;
