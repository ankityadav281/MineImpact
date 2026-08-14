import { Wind, Zap, Droplet, Trash2, Gem, RefreshCw } from 'lucide-react';
import './SolutionSection.css';

export default function SolutionSection() {
  const features = [
    {
      icon: <Wind size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Carbon Footprint',
      desc: 'Measure greenhouse gas emissions and understand carbon impact across lifecycle stages.',
      details: 'Quantify Scope 1, 2, and 3 emissions from heavy transport, process chemical reactions, and fuel combustion.',
    },
    {
      icon: <Zap size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Energy Consumption',
      desc: 'Track energy requirements across extraction, processing, transportation, manufacturing, and other activities.',
      details: 'Audit grid electrical usage, thermal fuels, and energy efficiency recovery opportunities in metallurgical plants.',
    },
    {
      icon: <Droplet size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Water Footprint',
      desc: 'Analyze water consumption and identify processes with significant water requirements.',
      details: 'Map freshwater withdrawal, recycled intake, water intensity indicators, and discharge quality parameters.',
    },
    {
      icon: <Trash2 size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Waste Generation',
      desc: 'Evaluate waste generated across different lifecycle stages and processes.',
      details: 'Classify hazardous vs. non-hazardous outputs, tailings volume, waste rock generation, and recycling rates.',
    },
    {
      icon: <Gem size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Resource Consumption',
      desc: 'Understand the consumption of raw materials and other natural resources.',
      details: 'Measure process chemicals, explosive products, auxiliary ores, and depletion indexes of geological deposits.',
    },
    {
      icon: <RefreshCw size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Lifecycle Impact',
      desc: 'Analyze environmental impact from raw material extraction through processing, use, recycling, and end-of-life.',
      details: 'Synthesize standard LCA indices (ReCiPe, TRACI) into digestible compliance and decision dashboards.',
    },
  ];

  return (
    <section id="features" className="solution-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Platform Capabilities
          </div>
          <h2 className="section-title">Meet MineImpact</h2>
          <p className="solution-title-lead">
            One platform. The complete lifecycle. A clearer picture of environmental impact.
          </p>
          <p className="section-desc">
            MineImpact brings lifecycle data together into a single platform to help users quantify, analyze, compare, and understand environmental impacts associated with mining and metallurgical activities.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid-3">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className="card-hover-effect solution-card"
            >
              <div className="solution-card-icon-wrapper">
                {feat.icon}
              </div>

              <h3 className="solution-card-title">
                {feat.title}
              </h3>

              <p className="solution-card-desc">
                {feat.desc}
              </p>

              <p className="solution-card-details">
                {feat.details}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
