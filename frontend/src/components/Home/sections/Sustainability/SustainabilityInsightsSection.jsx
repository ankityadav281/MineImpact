import { Target, TrendingUp, Cpu } from 'lucide-react';
import './SustainabilityInsightsSection.css';

export default function SustainabilityInsightsSection() {
  const cards = [
    {
      icon: <Target size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Identify Hotspots',
      desc: 'Find lifecycle stages responsible for the largest environmental impacts.',
      details: 'Pinpoint exactly which kiln, transportation route, or raw supply chain supply chain generates the bulk of carbon emissions or consumes excessive freshwater reserves.',
    },
    {
      icon: <Cpu size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Optimize Processes',
      desc: 'Understand where changes in energy, materials, transportation, or processes could reduce impact.',
      details: 'Run predictive simulations on material substitutions, fuel switches (e.g. coke to biomass/hydrogen), and closed-loop water recycling programs.',
    },
    {
      icon: <TrendingUp size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Support Decisions',
      desc: 'Use data-driven insights to support more sustainable operational and strategic decisions.',
      details: 'Arm boards and operational planners with detailed, verifiable LCA indicators for stakeholder ESG reporting, capital allocations, and green product labeling.',
    },
  ];

  return (
    <section id="insights" className="insights-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag insights-tag">
            LCA Intelligence
          </div>
          <h2 className="section-title insights-title">Turn Environmental Data Into Action</h2>
          <p className="section-desc" style={{ color: 'var(--charcoal-400)' }}>
            Transition from passive monitoring to active lifecycle footprint reductions. Make your environmental compliance data work for you.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid-3">
          {cards.map((card, idx) => (
            <div
              key={idx}
              className="glass-panel-dark insights-card"
            >
              <div className="insights-card-icon-wrapper">
                {card.icon}
              </div>

              <h3 className="insights-card-title">
                {card.title}
              </h3>

              <p className="insights-card-desc">
                {card.desc}
              </p>

              <p className="insights-card-details">
                {card.details}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
