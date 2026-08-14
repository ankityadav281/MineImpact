import HeroVisual from './HeroVisual';
import { ArrowRight } from 'lucide-react';
import './HeroSection.css';

export default function HeroSection({ onStartAssessment, onNavigate }) {
  const handleExploreClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('Signup', '/signup');
    } else {
      window.location.href = '/signup';
    }
  };

  return (
    <section id="home" className="hero-section">
      {/* Decorative blurred glow circles */}
      <div className="hero-glow-1"></div>
      <div className="hero-glow-2"></div>

      <div className="container hero-grid-container">
        {/* Left Side Content */}
        <div className="hero-content">
          <div className="hero-badge">
            <span className="animate-pulse-ring hero-badge-dot"></span>
            Life Cycle Assessment Platform
          </div>

          <h1 className="hero-headline">
            Measure{' '}
            <span className="hero-headline-gradient">
              Environmental Impact
            </span>{' '}
            Across the Entire Lifecycle.
          </h1>

          <p className="hero-subtitle">
            MineImpact helps mining and metallurgy organizations measure, analyze, and understand environmental impacts across the complete lifecycle of materials, processes, and products — from extraction to end-of-life.
          </p>

          <div className="hero-actions">
            <button
              onClick={onStartAssessment}
              id="btn-hero-primary"
              className="btn btn-primary hero-btn-primary"
            >
              Start an Assessment <ArrowRight size={18} />
            </button>
            <button
              onClick={handleExploreClick}
              id="btn-hero-secondary"
              className="btn btn-light-outline hero-btn-secondary"
            >
              Explore MineImpact
            </button>
          </div>
        </div>

        {/* Right Side Visualizer */}
        <div className="hero-visual-wrapper">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
