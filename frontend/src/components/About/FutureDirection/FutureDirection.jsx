import './FutureDirection.css';
import { Sparkles } from 'lucide-react';

export default function FutureDirection() {
  const directions = [
    { title: 'Advanced Life Cycle Assessment', desc: 'Integration of automated multi-product lifecycle streams.' },
    { title: 'Carbon Footprint Analysis', desc: 'Direct mapping of emissions to Scope 3 carbon supply chains.' },
    { title: 'Water Footprint Analysis', desc: 'Regional water scarcity indexing and process stress mapping.' },
    { title: 'ESG Metrics & Audits', desc: 'Automated conversion of environmental scores to ESG reporting indexes.' },
    { title: 'Scenario Modelling', desc: 'Predictive modeling of process modifications using machine learning.' },
    { title: 'Process Optimization', desc: 'Algorithmic feedback loops to reduce water and chemical wastage.' },
    { title: 'Environmental Benchmarking', desc: 'Anonymized benchmarking against international industry averages.' },
    { title: 'Sustainability Recommendations', desc: 'Automated AI recommendations to lower material impact footprints.' },
    { title: 'Automated Reporting', desc: 'Instant generation of audit documents matching local environmental standards.' },
    { title: 'Industry-Specific Models', desc: 'Tailored assessment profiles for steel, copper, aluminum, and gold.' },
    { title: 'Data Import / Export', desc: 'Direct REST API integration with corporate ERP databases.' },
    { title: 'Advanced Analytics', desc: 'Real-time telemetry streaming from smelting and grinding operations.' }
  ];

  return (
    <section className="future-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag future-tag">Future Development</div>
          <h2 className="section-title">Where MineImpact Can Go Next</h2>
          <p className="section-desc">
            Our roadmap focuses on expanding analytical capabilities to cover broader corporate compliance requirements.
          </p>
        </div>

        {/* 12 Cards Grid */}
        <div className="grid-3 future-grid">
          {directions.map((item, idx) => (
            <div key={idx} className="glass-panel future-card">
              <div className="future-card-header">
                <div className="future-badge-icon">
                  <Sparkles size={12} />
                </div>
                <span className="future-card-badge">Planned</span>
              </div>
              <h3 className="future-card-title">{item.title}</h3>
              <p className="future-card-desc">{item.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
