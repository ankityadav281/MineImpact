import './ImpactCategories.css';
import { Globe, Zap, Droplet, Trash2, Layers, Leaf, Wind, Activity } from 'lucide-react';

export default function ImpactCategories() {
  const categories = [
    {
      icon: <Globe size={24} />,
      title: 'Carbon Emissions',
      desc: 'Evaluate greenhouse gas (GHG) emissions (CO₂e) across Scope 1, 2, and 3 boundaries of raw operations.'
    },
    {
      icon: <Zap size={24} />,
      title: 'Energy Consumption',
      desc: 'Understand thermal and electrical energy requirements across comminution, smelting, and logistics.'
    },
    {
      icon: <Droplet size={24} />,
      title: 'Water Consumption',
      desc: 'Evaluate total water intake, recycled water ratios, and effluent discharge impact categories.'
    },
    {
      icon: <Trash2 size={24} />,
      title: 'Waste Generation',
      desc: 'Analyze volume of tailings, process waste, overburden rocks, and smelting slag outputs.'
    },
    {
      icon: <Layers size={24} />,
      title: 'Resource Consumption',
      desc: 'Understand resource depletion rates for fuel agents, processing chemicals, and geological deposits.'
    },
    {
      icon: <Leaf size={24} />,
      title: 'Land Impact',
      desc: 'Consider land clearance disturbance, local biodiversity risk indexes, and post-mining reclamation.'
    },
    {
      icon: <Wind size={24} />,
      title: 'Air Pollution',
      desc: 'Evaluate emissions of acidifying gases (SOx, NOx), metal particulates, and ambient dust.'
    },
    {
      icon: <Activity size={24} />,
      title: 'Overall Lifecycle Impact',
      desc: 'Combine indicators into consolidated ecosystem ratings for broader strategic reporting.'
    }
  ];

  return (
    <section className="impact-categories-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag impact-tag">Metrics & Compliance</div>
          <h2 className="section-title">Measuring What Matters</h2>
          <p className="section-desc">
            MineImpact evaluates environmental performance across eight primary ecological impact dimensions to provide structured compliance indicators.
          </p>
        </div>

        {/* 8 Cards Grid */}
        <div className="grid-4 categories-grid">
          {categories.map((cat, idx) => (
            <div key={idx} className="glass-panel card-hover-effect category-card">
              <div className="category-card-icon-wrapper">
                {cat.icon}
              </div>
              <h3 className="category-card-title">{cat.title}</h3>
              <p className="category-card-desc">{cat.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
