import './TechnologySection.css';
import { Database, Calculator, LayoutDashboard, Sliders, FileText, BarChart3, Code2, Server, HardDrive } from 'lucide-react';

export default function TechnologySection() {
  const capabilities = [
    {
      icon: <Database size={20} />,
      title: 'Lifecycle Data Management',
      desc: 'Stores and indexes standardized emission factors, process coefficients, and material matrices.'
    },
    {
      icon: <Calculator size={20} />,
      title: 'Environmental Calculations',
      desc: 'Converts raw energy, water, and material inputs into standard CO₂e footprints and compliance ratings.'
    },
    {
      icon: <LayoutDashboard size={20} />,
      title: 'Interactive Dashboards',
      desc: 'Renders dynamic visual charts that update instantly to flag process and logistics hotspots.'
    },
    {
      icon: <Sliders size={20} />,
      title: 'Scenario Analysis',
      desc: 'Models alterations in ore grade, transport routes, and fuels to compare alternative profiles.'
    },
    {
      icon: <FileText size={20} />,
      title: 'Sustainability Reporting',
      desc: 'Generates structured compliance and auditing reports designed for ESG corporate reporting.'
    },
    {
      icon: <BarChart3 size={20} />,
      title: 'Data Visualization',
      desc: 'Maps material lifecycle boundaries using readable linear and circular diagrams.'
    }
  ];

  return (
    <section className="tech-section">
      <div className="container tech-grid">
        {/* Left Column: Tech Stack & Description */}
        <div className="tech-info">
          <div className="section-tag tech-tag">Platform Architecture</div>
          <h2 className="section-title text-left">Built as a Digital Sustainability Platform</h2>
          
          <p className="tech-desc-text">
            MineImpact is designed as a modern web-based platform that combines structured lifecycle data, environmental calculations, interactive dashboards, and reporting capabilities.
          </p>

          {/* Actual Tech Stack Display */}
          <div className="tech-stack-panel glass-panel">
            <h3 className="tech-stack-title">Production Technology Stack</h3>
            
            <div className="tech-stack-items">
              <div className="tech-stack-item">
                <div className="tech-stack-icon-box react-color">
                  <Code2 size={22} />
                </div>
                <div className="tech-stack-detail">
                  <span className="tech-stack-label">Frontend Framework</span>
                  <span className="tech-stack-val">React.js</span>
                </div>
              </div>

              <div className="tech-stack-item">
                <div className="tech-stack-icon-box node-color">
                  <Server size={22} />
                </div>
                <div className="tech-stack-detail">
                  <span className="tech-stack-label">Backend Engine</span>
                  <span className="tech-stack-val">Node.js</span>
                </div>
              </div>

              <div className="tech-stack-item">
                <div className="tech-stack-icon-box sql-color">
                  <HardDrive size={22} />
                </div>
                <div className="tech-stack-detail">
                  <span className="tech-stack-label">Database Store</span>
                  <span className="tech-stack-val">SQL Server</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Platform Capabilities Grid */}
        <div className="tech-capabilities-wrapper">
          <div className="capabilities-grid">
            {capabilities.map((item, idx) => (
              <div key={idx} className="glass-panel capability-card card-hover-effect">
                <div className="capability-icon">
                  {item.icon}
                </div>
                <h4 className="capability-title">{item.title}</h4>
                <p className="capability-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
