import './MissionSection.css';
import { Target } from 'lucide-react';

export default function MissionSection() {
  return (
    <section className="mission-section">
      <div className="mission-glow-1"></div>
      <div className="mission-glow-2"></div>
      
      <div className="container mission-container">
        <div className="mission-badge">
          <Target size={14} />
          <span>Our Core Mission</span>
        </div>
        
        <h2 className="mission-title">Our Mission</h2>
        
        <blockquote className="mission-statement">
          “Make lifecycle environmental impact easier to measure, understand, and improve.”
        </blockquote>
        
        <p className="mission-desc">
          MineImpact aims to help organizations transform complex lifecycle information into clear environmental insights that can support better sustainability decisions.
        </p>
      </div>
    </section>
  );
}
