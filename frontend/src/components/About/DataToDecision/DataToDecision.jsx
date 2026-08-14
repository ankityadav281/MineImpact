import './DataToDecision.css';
import { Database, BarChart3, HelpCircle, CheckCircle, ArrowRight } from 'lucide-react';

export default function DataToDecision() {
  const steps = [
    {
      icon: <Database size={24} />,
      title: 'Collect',
      desc: 'Gather information about material mass, energy, water, shipping routes, emission factors, and operational stages.'
    },
    {
      icon: <BarChart3 size={24} />,
      title: 'Analyze',
      desc: 'Organize and compute the metrics according to standard lifecycle stages and parameters.'
    },
    {
      icon: <HelpCircle size={24} />,
      title: 'Understand',
      desc: 'Identify ecological hotspots, high carbon inputs, resource leaks, and key process contributors.'
    },
    {
      icon: <CheckCircle size={24} />,
      title: 'Improve',
      desc: 'Evaluate alternative process scenarios, materials, or logistics routes to mitigate impacts.'
    }
  ];

  return (
    <section className="data-decision-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag data-tag">Operational Flow</div>
          <h2 className="section-title">From Data to Sustainable Decisions</h2>
          <p className="section-desc">
            A structured workflow mapping how environmental audits proceed from information gathering to optimization.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="data-steps-wrapper">
          {steps.map((item, idx) => (
            <div key={idx} className="data-step-column">
              {/* Connector line for desktop */}
              {idx > 0 && (
                <div className="data-connector-arrow">
                  <ArrowRight size={22} className="connector-icon" />
                </div>
              )}
              
              <div className="glass-panel data-step-card card-hover-effect">
                <div className="data-step-badge">0{idx + 1}</div>
                <div className="data-step-icon">
                  {item.icon}
                </div>
                <h3 className="data-step-title">{item.title}</h3>
                <p className="data-step-desc">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
