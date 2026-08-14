import './FinalCTA.css';
import { ArrowRight } from 'lucide-react';

export default function FinalCTA({ onStartAssessment, onNavigate }) {
  const handleExploreClick = (e) => {
    e.preventDefault();
    if (onNavigate) {
      onNavigate('Signup', '/signup');
    } else {
      window.location.href = '/signup';
    }
  };

  return (
    <section className="about-cta-section">
      <div className="about-cta-glow"></div>
      
      <div className="container about-cta-container glass-panel-dark">
        <h2 className="about-cta-title">Ready to Measure Your Impact?</h2>
        
        <p className="about-cta-desc">
          Explore MineImpact and discover how lifecycle-based environmental assessment can help you better understand mining and metallurgical impacts.
        </p>

        <div className="about-cta-actions">
          <button
            onClick={onStartAssessment}
            className="btn btn-primary about-cta-btn-primary"
          >
            Start an Assessment <ArrowRight size={18} />
          </button>
          
          <button
            onClick={handleExploreClick}
            className="btn btn-light-outline about-cta-btn-secondary"
          >
            Explore MineImpact
          </button>
        </div>
      </div>
    </section>
  );
}
