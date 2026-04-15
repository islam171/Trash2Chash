import { Hero } from './components/Hero';
import { About } from './components/About';
import { HowItWorks } from './components/HowItWorks';
import { MapSection } from './components/MapSection';
import { Calculator } from './components/Calculator';
import { Leaderboard } from './components/Leaderboard';
import { Benefits } from './components/Benefits';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import '../styles/leaflet.css';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <HowItWorks />
      <MapSection />
      <Calculator />
      <Leaderboard />
      <Benefits />
      <CTA />
      <Footer />
    </div>
  );
}