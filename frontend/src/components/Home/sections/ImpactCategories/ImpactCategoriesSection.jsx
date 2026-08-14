import { useState } from 'react';
import { Globe, Droplet, Zap, Trash2, Hammer, Leaf, Wind, ShieldAlert } from 'lucide-react';
import './ImpactCategoriesSection.css';

export default function ImpactCategoriesSection() {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const categories = [
    {
      icon: <Globe size={20} />,
      emoji: '🌍',
      name: 'Carbon Emissions',
      desc: 'Scope 1, 2, and 3 carbon footprints, tracking greenhouse gas equivalence (CO₂e).',
      indicator: 85,
      unit: 'kg CO₂e / t',
      color: 'var(--emerald-500)',
    },
    {
      icon: <Droplet size={20} />,
      emoji: '💧',
      name: 'Water Consumption',
      desc: 'Total water withdrawn, recycled, and consumed across all chemical/beneficiation stages.',
      indicator: 65,
      unit: 'L / t',
      color: '#3b82f6',
    },
    {
      icon: <Zap size={20} />,
      emoji: '⚡',
      name: 'Energy Consumption',
      desc: 'Electrical, thermal, and chemical energy utilization indexes, highlighting efficiency savings.',
      indicator: 90,
      unit: 'kWh / t',
      color: 'var(--amber-500)',
    },
    {
      icon: <Trash2 size={20} />,
      emoji: '♻️',
      name: 'Waste Generation',
      desc: 'Volume of tailings, overburden rocks, smelting slags, and hazardous chemical residues.',
      indicator: 70,
      unit: 'kg / t',
      color: '#10b981',
    },
    {
      icon: <Hammer size={20} />,
      emoji: '⛏️',
      name: 'Resource Depletion',
      desc: 'Fossil fuels, processing chemical agents, raw additives, and geological deposit depletion ratios.',
      indicator: 45,
      unit: 'Index score',
      color: '#6366f1',
    },
    {
      icon: <Leaf size={20} />,
      emoji: '🌱',
      name: 'Land Impact',
      desc: 'Ecology disturbance footprint, vegetation clearance, and long-term site reclamation scores.',
      indicator: 55,
      unit: 'Hectares / Mt',
      color: '#22c55e',
    },
    {
      icon: <Wind size={20} />,
      emoji: '🌫️',
      name: 'Air Pollution',
      desc: 'Sulphur dioxide (SO₂), nitrogen oxides (NOx), heavy metal particulates, and volatile compound discharges.',
      indicator: 60,
      unit: 'ppm',
      color: '#f43f5e',
    },
    {
      icon: <ShieldAlert size={20} />,
      emoji: '🧪',
      name: 'Chemical / Process Impact',
      desc: 'Reagents leaching, cyanide usage hazards, acid mine drainage risk indexes, and smelting emissions.',
      indicator: 75,
      unit: 'Risk Category',
      color: '#a855f7',
    },
  ];

  return (
    <section id="assessments" className="impact-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Audit Parameters
          </div>
          <h2 className="section-title">What Does MineImpact Measure?</h2>
          <p className="section-desc">
            MineImpact evaluates environmental performance across key ecological indicators. Hover over each parameter to view compliance rating benchmarks.
          </p>
        </div>

        {/* Interactive Grid */}
        <div className="grid-4">
          {categories.map((cat, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                className={`impact-card ${isHovered ? 'hovered' : ''}`}
                style={{
                  borderColor: isHovered ? cat.color : 'var(--charcoal-200)'
                }}
              >
                {/* Header Icon + Emoji */}
                <div className="impact-card-header">
                  <div className="impact-card-icon-wrapper" style={{ color: cat.color }}>
                    {cat.icon}
                  </div>
                  <span className="impact-card-emoji">{cat.emoji}</span>
                </div>

                {/* Category Name */}
                <h3 className="impact-card-name">
                  {cat.name}
                </h3>

                {/* Description */}
                <p className="impact-card-desc">
                  {cat.desc}
                </p>

                {/* Dynamic Visual Progress Indicator */}
                <div className="impact-card-footer">
                  <div className="impact-card-bar-info">
                    <span>Audit Severity Weight</span>
                    <span style={{ color: cat.color }}>
                      {isHovered ? `${cat.indicator}%` : 'View Weight'}
                    </span>
                  </div>
                  {/* Progress bar container */}
                  <div className="impact-card-bar-bg">
                    <div
                      className="impact-card-bar-progress"
                      style={{
                        width: isHovered ? `${cat.indicator}%` : '15%',
                        backgroundColor: cat.color,
                      }}
                    />
                  </div>
                  {/* Subtext info */}
                  <div className="impact-card-subtext">
                    <span>Metric Unit:</span>
                    <span>{cat.unit}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
