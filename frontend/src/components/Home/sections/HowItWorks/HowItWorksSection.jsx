import { Database, Network, Percent, BarChart4, ArrowRight } from 'lucide-react';
import './HowItWorksSection.css';

export default function HowItWorksSection() {
  const steps = [
    {
      num: '1',
      icon: <Database size={24} />,
      title: 'Enter Data',
      desc: 'Users enter information about materials, processes, energy, water, transportation, emissions, waste, and other lifecycle activities.',
      color: 'var(--emerald-500)',
    },
    {
      num: '2',
      icon: <Network size={24} />,
      title: 'Build the Lifecycle',
      desc: 'The system organizes the information according to lifecycle stages.',
      color: 'var(--emerald-600)',
    },
    {
      num: '3',
      icon: <Percent size={24} />,
      title: 'Calculate Impact',
      desc: 'MineImpact processes the input data and calculates relevant environmental impact indicators.',
      color: 'var(--emerald-700)',
    },
    {
      num: '4',
      icon: <BarChart4 size={24} />,
      title: 'Analyze & Improve',
      desc: 'Users receive dashboards, comparisons, reports, and insights that help identify opportunities for sustainability improvements.',
      color: 'var(--emerald-800)',
    },
  ];

  return (
    <section id="how-it-works" className="howitworks-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Workflow Process
          </div>
          <h2 className="section-title">How MineImpact Works</h2>
          <p className="section-desc">
            A simple, scientifically grounded 4-step workflow to transition raw industrial input metrics into enterprise sustainability action.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="howitworks-card"
            >
              {/* Step Number Ribbon */}
              <div
                className="howitworks-step-num"
                style={{
                  backgroundColor: step.color,
                }}
              >
                {step.num}
              </div>

              {/* Icon Container */}
              <div className="howitworks-icon-wrapper">
                {step.icon}
              </div>

              <h3 className="howitworks-card-title">
                {step.title}
              </h3>

              <p className="howitworks-card-desc">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Visual Flow Banner */}
        <div className="glass-panel howitworks-flow-banner">
          <span className="howitworks-flow-banner-title">
            System Core Flow
          </span>

          <div className="howitworks-flow-badge">
            <Database size={14} className="text-accent" /> Data Input
          </div>

          <ArrowRight size={16} style={{ color: 'var(--charcoal-400)' }} />

          <div className="howitworks-flow-badge">
            <Network size={14} className="text-accent" /> Lifecycle Builder
          </div>

          <ArrowRight size={16} style={{ color: 'var(--charcoal-400)' }} />

          <div className="howitworks-flow-badge">
            <Percent size={14} className="text-accent" /> Calculation Engine
          </div>

          <ArrowRight size={16} style={{ color: 'var(--charcoal-400)' }} />

          <div className="howitworks-flow-badge-active">
            <BarChart4 size={14} /> Actionable Insights
          </div>
        </div>

      </div>
    </section>
  );
}
