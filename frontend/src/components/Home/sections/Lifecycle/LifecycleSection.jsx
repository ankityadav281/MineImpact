import { useState } from 'react';
import { Hammer, Truck, Cpu, Factory, ShieldCheck, ShoppingCart, RefreshCw, Trash2, ArrowRight } from 'lucide-react';
import './LifecycleSection.css';

export default function LifecycleSection() {
  const [selectedStage, setSelectedStage] = useState(0);

  const stages = [
    {
      step: '01',
      name: 'Extraction',
      icon: <Hammer size={20} />,
      title: 'Raw Material Extraction',
      desc: 'Raw material extraction and mining activities.',
      detailedDesc: 'Includes drilling, blasting, dragline operations, overburden removal, and mine site drainage management. Major focuses are land disturbance, diesel use, and ecological remediation.',
      metrics: { primaryEmissions: 'Heavy duty diesel exhaust', resourceFocus: 'Ore grade dilution', waterUse: 'Mine water drainage' }
    },
    {
      step: '02',
      name: 'Transportation',
      icon: <Truck size={20} />,
      title: 'Logistics & Movement',
      desc: 'Movement of ore, materials, fuels, and products.',
      detailedDesc: 'Covers rail transportation, haul trucks, maritime shipping of concentrates, and pipeline movement of slurry. Heavy emphasis on fuel-to-weight ratios and logistical efficiency.',
      metrics: { primaryEmissions: 'Maritime bunker / Diesel fuel', resourceFocus: 'Logistical routing', waterUse: 'Negligible' }
    },
    {
      step: '03',
      name: 'Processing',
      icon: <Cpu size={20} />,
      title: 'Ore Processing & Beneficiation',
      desc: 'Crushing, grinding, beneficiation, concentration, and other activities.',
      detailedDesc: 'Involves comminution (crushing/grinding), flotation cells, magnetic separation, and tailing filtration. This is typically the most electricity-intensive phase in a mining site.',
      metrics: { primaryEmissions: 'Indirect grid emissions', resourceFocus: 'Grinding ball wear', waterUse: 'Tailings recycling water' }
    },
    {
      step: '04',
      name: 'Metallurgy',
      icon: <Factory size={20} />,
      title: 'Smelting & Refining',
      desc: 'Smelting, refining, alloy production, and metallurgical processes.',
      detailedDesc: 'Pyrometallurgical (furnaces) and hydrometallurgical (leaching) refining processes. Carbon reductants and heat generation cause significant direct greenhouse gas emissions.',
      metrics: { primaryEmissions: 'Direct process CO₂ (coke/gas)', resourceFocus: 'Refractory materials', waterUse: 'Process cooling water' }
    },
    {
      step: '05',
      name: 'Manufacturing',
      icon: <ShieldCheck size={20} />,
      title: 'Alloys & Product Fabrication',
      desc: 'Transformation of metals and materials into usable products.',
      detailedDesc: 'Alloying, casting, rolling, extruding, and shaping metal products for industrial construction, aerospace, automotive, or electronics applications.',
      metrics: { primaryEmissions: 'Fabrication scrap emissions', resourceFocus: 'Alloy agent additives', waterUse: 'Cooling circuits' }
    },
    {
      step: '06',
      name: 'Use',
      icon: <ShoppingCart size={20} />,
      title: 'Product Operations (Use Phase)',
      desc: 'Environmental impact associated with the use phase where applicable.',
      detailedDesc: 'Tracks the operational footprint of finished metals in the economy (e.g. lightweight aluminum reducing automotive emissions over a 15-year lifecycle).',
      metrics: { primaryEmissions: 'Maintenance operations', resourceFocus: 'Corrosion wear', waterUse: 'Operational washing' }
    },
    {
      step: '07',
      name: 'Recycling',
      icon: <RefreshCw size={20} />,
      title: 'Circular Metal Recovery',
      desc: 'Recovery and recycling of materials.',
      detailedDesc: 'Collection, sorting, shredding, and secondary melting of scrap metals. Recycling bypasses mining and smelting, saving up to 95% of energy requirements.',
      metrics: { primaryEmissions: 'Secondary scrap melting', resourceFocus: 'Sorting efficiency', waterUse: 'Cooling loops' }
    },
    {
      step: '08',
      name: 'End-of-Life',
      icon: <Trash2 size={20} />,
      title: 'Waste Treatment & Disposal',
      desc: 'Waste treatment, disposal, and final lifecycle impacts.',
      detailedDesc: 'Landfill operations, long-term slag disposal, and toxic monitoring. Outlines the irreversible material losses and final carbon footprint of non-reclaimed slag.',
      metrics: { primaryEmissions: 'Decommissioning footprints', resourceFocus: 'Slag leaching containment', waterUse: 'Leachate treatment' }
    },
  ];

  return (
    <section id="sustainability" className="lifecycle-main">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag lifecycle-tag">
            Timeline Framework
          </div>
          <h2 className="section-title lifecycle-title">From Mine to End-of-Life</h2>
          <p className="section-desc lifecycle-desc">
            MineImpact enables tracking and modeling of carbon emissions, water use, waste, and chemical impacts at each stage of a metal's value chain.
          </p>
        </div>

        {/* Timeline Layout */}
        <div className="lifecycle-layout">
          
          {/* Horizontal Timeline (Desktop Only) */}
          <div className="lifecycle-horizontal-container">
            {/* Horizontal Line background */}
            <div className="lifecycle-horizontal-line-bg">
              {/* Highlight Progress Line */}
              <div
                className="lifecycle-horizontal-line-progress"
                style={{
                  width: `${(selectedStage / (stages.length - 1)) * 100}%`,
                }}
              />
            </div>

            {stages.map((stage, idx) => {
              const isSelected = selectedStage === idx;
              return (
                <button
                  key={stage.step}
                  onClick={() => setSelectedStage(idx)}
                  className="lifecycle-stage-btn"
                >
                  {/* Step Bubble */}
                  <div className={`lifecycle-stage-bubble ${isSelected ? 'active' : 'inactive'}`}>
                    {stage.icon}
                  </div>

                  {/* Step Number */}
                  <span className={`lifecycle-stage-step-num ${isSelected ? 'active' : 'inactive'}`}>
                    {stage.step}
                  </span>

                  {/* Stage Name */}
                  <span className={`lifecycle-stage-name ${isSelected ? 'active' : 'inactive'}`}>
                    {stage.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Vertical Timeline Tree (Mobile Only) */}
          <div className="lifecycle-vertical-container">
            {stages.map((stage, idx) => {
              const isSelected = selectedStage === idx;
              return (
                <div
                  key={stage.step}
                  onClick={() => setSelectedStage(idx)}
                  className={`lifecycle-vertical-item ${isSelected ? 'active' : 'inactive'}`}
                >
                  <div className={`lifecycle-vertical-bubble ${isSelected ? 'active' : 'inactive'}`}>
                    {stage.icon}
                  </div>
                  <div>
                    <span className="lifecycle-vertical-step-tag">
                      Stage {stage.step}
                    </span>
                    <h3 className="lifecycle-vertical-title">{stage.name}</h3>
                    <p className="lifecycle-vertical-desc">{stage.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detailed Stage Description Panel */}
          <div className="glass-panel-dark lifecycle-details-panel">
            <div>
              <div className="lifecycle-details-header">
                <span className="lifecycle-details-step-badge">
                  STAGE {stages[selectedStage].step}
                </span>
                <h3 className="lifecycle-details-title">
                  {stages[selectedStage].title}
                </h3>
              </div>

              <p className="lifecycle-details-text">
                {stages[selectedStage].detailedDesc}
              </p>

              <div className="lifecycle-details-tip">
                <ArrowRight size={14} className="text-accent" /> Click stages above to view operational audits.
              </div>
            </div>

            {/* Metrics Panel */}
            <div className="lifecycle-details-metrics-panel">
              <h4 className="lifecycle-metrics-header">
                Audit Metrics Highlight
              </h4>

              <div className="lifecycle-metric-group">
                <span className="lifecycle-metric-label">Primary Emissions Driver</span>
                <span className="lifecycle-metric-value">{stages[selectedStage].metrics.primaryEmissions}</span>
              </div>

              <div className="lifecycle-metric-group">
                <span className="lifecycle-metric-label">Resource Auditing Focus</span>
                <span className="lifecycle-metric-value">{stages[selectedStage].metrics.resourceFocus}</span>
              </div>

              <div className="lifecycle-metric-group">
                <span className="lifecycle-metric-label">Water Management</span>
                <span className="lifecycle-metric-value">{stages[selectedStage].metrics.waterUse}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
