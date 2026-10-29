import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import usePageMeta from '../hooks/usePageMeta';
import { scrollToElement } from '../lib/smoothScroll';
import Navbar from '../components/layout/Navbar';
import SiteFooter from '../components/layout/SiteFooter';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import PhilosophySection from '../components/home/PhilosophySection';
import ConceptSection from '../components/home/ConceptSection';
import ServicesSection from '../components/home/ServicesSection';
import CountingSection from '../components/home/CountingSection';
import AwardsSection from '../components/home/AwardsSection';
import ProjectsSection from '../components/home/ProjectsSection';
import CtaSection from '../components/home/CtaSection';

export default function HomePage() {
  usePageMeta({
    title: 'Kaarkhanaa — Thoughtfully Designed Homes & Offices',
    description:
      'Founder-led interior design studio Kaarkhanaa, crafting thoughtful homes and offices across Delhi NCR, Rajasthan and Maharashtra.',
  });

  // Footer links from other pages arrive here with a hash, so scroll once the sections exist.
  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return undefined;
    const frame = requestAnimationFrame(() => scrollToElement(document.getElementById(hash.slice(1))));
    return () => cancelAnimationFrame(frame);
  }, [hash]);

  return (
    <>
      <Navbar />
      <div className="track-hero-about">
        <HeroSection />
        <AboutSection />
      </div>
      <PhilosophySection />
      <ConceptSection />
      <div id="service" className="track-services">
        <ServicesSection />
      </div>
      <div className="track-counting">
        <CountingSection />
      </div>
      <AwardsSection />
      <div id="project" className="track-projects">
        <ProjectsSection />
      </div>
      <div className="track-cta">
        <CtaSection />
      </div>
      <SiteFooter />
    </>
  );
}
