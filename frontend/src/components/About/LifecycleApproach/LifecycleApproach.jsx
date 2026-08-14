import { useState } from 'react';
import { Hammer, Truck, Cpu, Factory, ShieldCheck, ShoppingCart, RefreshCw, Trash2 } from 'lucide-react';
import './LifecycleApproach.css';

export default function LifecycleApproach() {
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  const stages = [
    {
      name: 'Extraction',
      icon: <Hammer size={18} />,
      label: 'Mining & Extraction',
      desc: 'Raw material extraction and mining activities. Focuses on overburden removal, energy and fuel consumption, water drainage, and ecological remediation.'
    },
    {
      name: 'Transportation',
      icon: <Truck size={18} />,
      label: 'Logistics & Shipping',
      desc: 'Movement of raw ore, intermediate concentrates, chemical agents, and final metal products via rail, haul truck, pipeline, or cargo shipping.'
    },
    {
      name: 'Processing',
      icon: <Cpu size={18} />,
      label: 'Ore Processing & Beneficiation',
      desc: 'Crushing, grinding, size separation, flotation cells, magnetic separation, and tailing filtration. Typically represents the highest electrical grid load.'
    },
    {
      name: 'Metallurgy',
      icon: <Factory size={18} />,
      label: 'Smelting & Refining',
      desc: 'Smelting operations, pyro-refining, leaching, and alloy processing. High chemical agent use and direct greenhouse gas emissions from coke and natural gas reductants.'
    },
    {
      name: 'Manufacturing',
      icon: <ShieldCheck size={18} />,
      label: 'Transformation into Products',
      desc: 'Alloy manufacturing, metal sheet rolling, extrusion, casting, and assembly of metallic structures for industrial, automotive, or green tech applications.'
    },
    {
      name: 'Use',
      icon: <ShoppingCart size={18} />,
      label: 'Product Use Phase',
      desc: 'Environmental benefits or operational impacts associated with the product usage lifecycle (e.g. lightweight aluminum improving automotive fuel economy).'
    },
    {
      name: 'Recycling',
      icon: <RefreshCw size={18} />,
      label: 'Circular Recovery & Reuse',
      desc: 'Secondary smelting, sorting, scrap shredding, and waste reclamation. Recycling bypassed mining/smelting energy consumption by up to 90-95%.'
    },
    {
      name: 'End-of-Life',
      icon: <Trash2 size={18} />,
      label: 'Slag Treatment & Disposal',
      desc: 'Slag landfill operations, tailings dam management, chemical leaching containment, and long-term site reclamation audits.'
    }
  ];

  return (
    <section className="approach-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag approach-tag">Assessment Framework</div>
          <h2 className="section-title">Our Lifecycle Approach</h2>
          <p className="section-desc">
            MineImpact tracks environmental performance across all key stages of the industrial value chain, looking beyond isolated operations to consider the complete material lifetime.
          </p>
        </div>

        <div className="approach-grid">
          {/* Left Column: Orbit Circle */}
          <div className="approach-circle-wrapper">
            <div className="approach-circle-container">
              {/* Decorative Rings */}
              <div className="approach-ring-dashed"></div>
              <div className="approach-ring-solid"></div>
              
              {/* Central Node */}
              <div className="approach-center-node">
                <span className="approach-center-brand">Mine<span>Impact</span></span>
                <span className="approach-center-subtitle">Lifecycle Assessment</span>
              </div>

              {/* Orbiting Stage Nodes */}
              {stages.map((stage, idx) => {
                // Space 8 stages at 45deg intervals, offset by -90deg so step 1 starts at the top
                const angle = idx * 45 - 90;
                const radians = (angle * Math.PI) / 180;
                const radius = 135; // Radius in pixels
                const x = Math.cos(radians) * radius;
                const y = Math.sin(radians) * radius;
                
                const isActive = activeStageIdx === idx;

                return (
                  <button
                    key={idx}
                    className={`approach-stage-node ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveStageIdx(idx)}
                    onMouseEnter={() => setActiveStageIdx(idx)}
                    style={{
                      transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`
                    }}
                    aria-label={`View stage: ${stage.name}`}
                  >
                    <div className="approach-node-bubble">
                      {stage.icon}
                    </div>
                    <span className="approach-node-title-overlay">{stage.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Stage Content */}
          <div className="approach-detail-panel glass-panel">
            <div className="approach-detail-header">
              <span className="approach-detail-num">0{activeStageIdx + 1}</span>
              <div className="approach-detail-header-text">
                <span className="approach-detail-tag">Stage details</span>
                <h3 className="approach-detail-title">{stages[activeStageIdx].label}</h3>
              </div>
            </div>
            
            <p className="approach-detail-desc">
              {stages[activeStageIdx].desc}
            </p>

            <div className="approach-detail-indicators">
              <div className="approach-indicator-item">
                <span className="approach-indicator-dot"></span>
                <span>Traceable mass streams</span>
              </div>
              <div className="approach-indicator-item">
                <span className="approach-indicator-dot"></span>
                <span>Scope 1, 2 & 3 support</span>
              </div>
              <div className="approach-indicator-item">
                <span className="approach-indicator-dot"></span>
                <span>Tailored ESG compliance metrics</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
