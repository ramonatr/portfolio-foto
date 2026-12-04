import Hero from '../components/Hero';
import TrustBanner from '../components/TrustBanner';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import SmallProjects from '../components/SmallProjects';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import { usePageMeta } from '../hooks/usePageMeta';

export default function HomePage() {
  usePageMeta();
  return (
    <>
      <Hero />
      <TrustBanner />
      <About />
      <Skills />
      <Projects />
      <SmallProjects />
      <Contact />
      <Footer />
    </>
  );
}
