import HeroSection from './components/HeroSection';
import ManifestoSection from './components/ManifestoSection';
import WorkSection from './components/WorkSection';
import ArsenalSection from './components/ArsenalSection';
import ProcessSection from './components/ProcessSection';
import DualitySection from './components/DualitySection';
import FluxSection from './components/FluxSection';
import AwardsSection from './components/AwardsSection';
import TunnelSection from './components/TunnelSection';
import ContactSection from './components/ContactSection';
import CustomCursor from './components/CustomCursor';

export function App() {
  return (
    <div className="w-full min-h-screen bg-white cursor-none overflow-x-hidden">
      <CustomCursor />
      <HeroSection />
      <ManifestoSection />
      <WorkSection />
      <ArsenalSection />
      <ProcessSection />
      <DualitySection />
      <FluxSection />
      <AwardsSection />
      <TunnelSection />
      <ContactSection />
    </div>
  );
}
