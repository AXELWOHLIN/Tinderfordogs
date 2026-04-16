import Nav from '../components/landing/Nav';
import Hero from '../components/landing/Hero';
import Stats from '../components/landing/Stats';
import Features from '../components/landing/Features';
import Workflows from '../components/landing/Workflows';
import Proof from '../components/landing/Proof';
import Pricing from '../components/landing/Pricing';
import CTA from '../components/landing/CTA';
import Footer from '../components/landing/Footer';

export default function Page() {
  return (
    <main>
      <Nav />
      <Hero />
      <Stats />
      <Features />
      <Workflows />
      <Proof />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
