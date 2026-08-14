import { Workflow, Database, Eye, GitCompare, Server, Lightbulb } from 'lucide-react';
import './BenefitsSection.css';

export default function BenefitsSection() {
  const benefits = [
    {
      icon: <Workflow size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Lifecycle Perspective',
      desc: 'Trace complete values from extraction to reclamation, bypassing simple localized footprint summaries.',
    },
    {
      icon: <Database size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Data-Driven Analysis',
      desc: 'Ground your sustainability decisions in verified primary audit metrics and scientific calculations.',
    },
    {
      icon: <Eye size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Environmental Transparency',
      desc: 'Provide verified ESG audits to stakeholders, capital underwriters, and regulators with complete confidence.',
    },
    {
      icon: <GitCompare size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Scenario Comparison',
      desc: 'Evaluate process optimizations, fuel switches, and closed-loop setups side-by-side prior to capital spends.',
    },
    {
      icon: <Server size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Centralized Sustainability Data',
      desc: 'Merge fragmented siloed spreadsheets into a single unified cloud workspace for audit readiness.',
    },
    {
      icon: <Lightbulb size={24} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Actionable Insights',
      desc: 'Pinpoint specific process hotspots and receive automated optimization ideas to reduce waste.',
    },
  ];

  return (
    <section id="benefits" className="benefits-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Platform Benefits
          </div>
          <h2 className="section-title">Why MineImpact?</h2>
          <p className="section-desc">
            Maximize both environmental sustainability and operational efficiency. Here is why mining and metal enterprises choose MineImpact.
          </p>
        </div>

        {/* Grid Cards */}
        <div className="grid-3">
          {benefits.map((ben, idx) => (
            <div
              key={idx}
              className="card-hover-effect benefits-card"
            >
              <div className="benefits-card-icon-wrapper">
                {ben.icon}
              </div>

              <div>
                <h3 className="benefits-card-title">
                  {ben.title}
                </h3>
                <p className="benefits-card-desc">
                  {ben.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
