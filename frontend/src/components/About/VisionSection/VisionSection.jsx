import './VisionSection.css';
import { Compass } from 'lucide-react';

export default function VisionSection() {
  return (
    <section className="vision-section">
      <div className="container vision-container">
        
        {/* Left Side: SVG compass indicator or graphics */}
        <div className="vision-icon-column">
          <div className="vision-icon-outer animate-pulse-ring">
            <div className="vision-icon-inner">
              <Compass size={40} className="vision-compass-icon" />
            </div>
          </div>
        </div>

        {/* Right Side: Vision Statement & Detail */}
        <div className="vision-content">
          <div className="section-tag vision-tag">Our Vision</div>
          <h2 className="section-title text-left">Our Vision</h2>
          
          <blockquote className="vision-statement">
            "A future where every major mining and metallurgical decision can be supported by clear, transparent, and lifecycle-based environmental information."
          </blockquote>
          
          <p className="vision-desc">
            We envision a mining and metallurgy ecosystem where environmental performance is considered throughout the entire lifecycle — from the first stage of extraction to the final stage of material recovery or disposal.
          </p>
        </div>

      </div>
    </section>
  );
}
