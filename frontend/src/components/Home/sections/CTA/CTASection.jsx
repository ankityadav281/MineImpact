import { ArrowRight } from 'lucide-react';
import './CTASection.css';

export default function CTASection({ onStartAssessment, onNavigate }) {
  const handleExploreClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('Signup', '/signup');
    } else {
      window.location.href = '/signup';
    }
  };

  return (
    <section id="cta" className="cta-section">
      {/* Decorative Blur glows */}
      <div className="cta-glow-1" />
      <div className="cta-glow-2" />

      <div className="container">
        <div className="cta-inner">
          
          <span className="cta-badge">
            Start Auditing Today
          </span>

          <h2 className="cta-heading">
            Ready to Understand Your Environmental Impact?
          </h2>

          <p className="cta-text">
            Start evaluating the environmental impact of your mining and metallurgical activities across the complete lifecycle.
          </p>

          <div className="cta-buttons-container">
            <button
              onClick={onStartAssessment}
              id="btn-cta-primary"
              className="btn btn-primary cta-btn-primary"
            >
              Start Your Assessment <ArrowRight size={18} />
            </button>
            <button
              onClick={handleExploreClick}
              id="btn-cta-secondary"
              className="btn btn-light-outline cta-btn-secondary"
            >
              Explore MineImpact
            </button>
          </div>

        </div>
      </div>
    </section>
  );
}
