import './Principles.css';
import { Compass, Database, Eye, TrendingUp, Scale } from 'lucide-react';

export default function Principles() {
  const principles = [
    {
      icon: <Compass size={24} />,
      title: 'Lifecycle Thinking',
      desc: 'Look beyond individual localized operations and evaluate ecological parameters throughout the entire value chain.'
    },
    {
      icon: <Database size={24} />,
      title: 'Data-Driven Assessment',
      desc: 'Use structured project inputs, mass balances, and chemical coefficients to back environmental metrics with proof.'
    },
    {
      icon: <Eye size={24} />,
      title: 'Transparency',
      desc: 'Present environmental models and indicator calculations in a clear, visible, and fully traceable manner.'
    },
    {
      icon: <TrendingUp size={24} />,
      title: 'Continuous Improvement',
      desc: 'Identify specific process hotspots and run comparative audits to support targeted environmental impact mitigation.'
    },
    {
      icon: <Scale size={24} />,
      title: 'Sustainable Decision Making',
      desc: 'Empower operations teams to run scenario analysis to compare alternatives and make better decisions.'
    }
  ];

  return (
    <section className="principles-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag principles-tag">Core Values</div>
          <h2 className="section-title">Our Principles</h2>
          <p className="section-desc">
            The foundation of our platform is guided by a commitment to standard methods and environmental accountability.
          </p>
        </div>

        {/* 5 Card Grid layout */}
        <div className="principles-grid">
          {principles.map((item, idx) => (
            <div key={idx} className="glass-panel card-hover-effect principle-card">
              <div className="principle-card-decor"></div>
              
              <div className="principle-card-header">
                <div className="principle-card-icon">
                  {item.icon}
                </div>
                <span className="principle-card-idx">0{idx + 1}</span>
              </div>
              
              <h3 className="principle-card-title">{item.title}</h3>
              <p className="principle-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
