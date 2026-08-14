import { useEffect } from 'react';
import AboutHero from './AboutHero/AboutHero';
import WhatIsMineImpact from './WhatIsMineImpact/WhatIsMineImpact';
import WhyMineImpact from './WhyMineImpact/WhyMineImpact';
import EnvironmentalChallenge from './EnvironmentalChallenge/EnvironmentalChallenge';
import LifecycleApproach from './LifecycleApproach/LifecycleApproach';
import ImpactCategories from './ImpactCategories/ImpactCategories';
import MissionSection from './MissionSection/MissionSection';
import VisionSection from './VisionSection/VisionSection';
import TargetUsers from './TargetUsers/TargetUsers';
import Principles from './Principles/Principles';
import DataToDecision from './DataToDecision/DataToDecision';
import MineImpactSummary from './MineImpactSummary/MineImpactSummary';
import FutureDirection from './FutureDirection/FutureDirection';
import FinalCTA from './FinalCTA/FinalCTA';
import './AboutPage.css';

export default function AboutPage({ onStartAssessment, onNavigate }) {
  useEffect(() => {
    // Scroll reveal observer
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };

    const handleReveal = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Reveal once
        }
      });
    };

    const observer = new IntersectionObserver(handleReveal, observerOptions);
    
    // Select all sections on the about page to trigger reveal animation
    const elements = document.querySelectorAll('.reveal-on-scroll');
    elements.forEach(el => observer.observe(el));

    // Scroll to top on page mount
    window.scrollTo(0, 0);

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <div className="about-page-wrapper">
      <div className="reveal-on-scroll">
        <AboutHero />
      </div>
      <div className="reveal-on-scroll">
        <WhatIsMineImpact />
      </div>
      <div className="reveal-on-scroll">
        <WhyMineImpact />
      </div>
      <div className="reveal-on-scroll">
        <EnvironmentalChallenge />
      </div>
      <div className="reveal-on-scroll">
        <LifecycleApproach />
      </div>
      <div className="reveal-on-scroll">
        <ImpactCategories />
      </div>
      <div className="reveal-on-scroll">
        <MissionSection />
      </div>
      <div className="reveal-on-scroll">
        <VisionSection />
      </div>
      <div className="reveal-on-scroll">
        <TargetUsers />
      </div>
      <div className="reveal-on-scroll">
        <Principles />
      </div>
      <div className="reveal-on-scroll">
        <DataToDecision />
      </div>
      <div className="reveal-on-scroll">
        <MineImpactSummary />
      </div>
      <div className="reveal-on-scroll">
        <FutureDirection />
      </div>
      <div className="reveal-on-scroll">
        <FinalCTA 
          onStartAssessment={onStartAssessment} 
          onNavigate={onNavigate} 
        />
      </div>
    </div>
  );
}
