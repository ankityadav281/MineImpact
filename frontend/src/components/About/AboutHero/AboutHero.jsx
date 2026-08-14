import './AboutHero.css';
import { Shield, Sparkles, ArrowRight } from 'lucide-react';

export default function AboutHero() {
  const steps = [
    { label: 'Mining', desc: 'Raw Extraction' },
    { label: 'Processing', desc: 'Ore Beneficiation' },
    { label: 'Metallurgy', desc: 'Smelting & Refining' },
    { label: 'Manufacturing', desc: 'Product Alloys' },
    { label: 'Use', desc: 'Product Lifetime' },
    { label: 'Recycling', desc: 'Material Recovery' }
  ];

  return (
    <section className="about-hero">
      <div className="about-hero-glow-1"></div>
      <div className="about-hero-glow-2"></div>
      
      <div className="container about-hero-grid">
        {/* Hero Left Content */}
        <div className="about-hero-content">
          <div className="about-hero-badge">
            <Shield size={14} className="about-hero-badge-icon" />
            <span>About MineImpact</span>
          </div>
          
          <h1 className="about-hero-title">
            Understanding Environmental Impact{' '}
            <span className="about-hero-title-highlight">
              From Mine to End-of-Life.
            </span>
          </h1>
          
          <p className="about-hero-subtitle">
            MineImpact is a life cycle environmental impact and sustainability assessment platform designed specifically for the mining and metallurgy industry. We help organizations evaluate how materials, processes, and products affect the environment throughout their entire value chain.
          </p>

          <div className="about-hero-tagline-box">
            <span className="about-hero-tagline-title">MineImpact Core</span>
            <span className="about-hero-tagline-desc">Measure Impact. Improve Sustainability.</span>
          </div>
        </div>

        {/* Hero Right Visual */}
        <div className="about-hero-visual">
          <div className="glass-panel-dark about-hero-visual-card">
            <div className="about-hero-visual-header">
              <Sparkles size={16} className="text-accent" />
              <span>Platform Value Chain Scope</span>
            </div>
            
            <div className="about-hero-flow">
              {steps.map((step, idx) => (
                <div key={idx} className="about-hero-flow-node-wrapper">
                  {idx > 0 && (
                    <div className="about-hero-flow-arrow">
                      <ArrowRight size={14} />
                    </div>
                  )}
                  <div className="about-hero-flow-node">
                    <div className="about-hero-node-circle">
                      {idx + 1}
                    </div>
                    <div className="about-hero-node-info">
                      <span className="about-hero-node-name">{step.label}</span>
                      <span className="about-hero-node-desc">{step.desc}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="about-hero-visual-footer">
              <div className="about-hero-center-badge">
                <span className="animate-pulse-ring about-hero-center-dot"></span>
                <span>MineImpact Lifecycle Assessment</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
