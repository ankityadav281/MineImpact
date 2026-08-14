import './MineImpactSummary.css';
import { Database, Cpu, Layout, ShieldCheck, ArrowRight } from 'lucide-react';

export default function MineImpactSummary() {
  const steps = [
    {
      label: 'INPUT',
      title: 'Lifecycle & Process Data',
      icon: <Database size={24} />,
      desc: 'Enter mass inputs, water volume, and logistics details.',
      color: '#10b981'
    },
    {
      label: 'ANALYSIS',
      title: 'Environmental Impact Calculation',
      icon: <Cpu size={24} />,
      desc: 'Platform processes chemical and material streams.',
      color: '#34d399'
    },
    {
      label: 'OUTPUT',
      title: 'Dashboards + Comparisons + Reports',
      icon: <Layout size={24} />,
      desc: 'Visualize results and generate compliant audit documents.',
      color: '#6ee7b7'
    },
    {
      label: 'RESULT',
      title: 'Better Sustainability Decisions',
      icon: <ShieldCheck size={24} />,
      desc: 'Identify process optimizations and reduce footprints.',
      color: '#059669'
    }
  ];

  return (
    <section className="summary-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag summary-tag">Architecture Map</div>
          <h2 className="section-title">MineImpact in One View</h2>
          <p className="section-desc">
            A high-level view showing how user process inputs are processed and translated into actionable insights.
          </p>
        </div>

        {/* Visual flow stream */}
        <div className="summary-flow-container">
          {steps.map((step, idx) => (
            <div key={idx} className="summary-flow-step-wrapper">
              {idx > 0 && (
                <div className="summary-flow-divider">
                  <ArrowRight size={24} className="flow-divider-arrow" />
                </div>
              )}
              
              <div 
                className="glass-panel summary-flow-card"
                style={{
                  borderTop: `4px solid ${step.color}`
                }}
              >
                <span className="summary-flow-label" style={{ color: step.color }}>
                  {step.label}
                </span>
                
                <div className="summary-flow-icon-circle" style={{ backgroundColor: `${step.color}15`, color: step.color }}>
                  {step.icon}
                </div>
                
                <h3 className="summary-flow-title">{step.title}</h3>
                <p className="summary-flow-desc">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
