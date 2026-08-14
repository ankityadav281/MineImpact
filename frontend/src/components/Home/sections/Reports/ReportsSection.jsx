import { 
  FileText, 
  Download, 
  ShieldCheck, 
  Layers, 
  Flame, 
  Droplet, 
  RefreshCw,
  Award,
  ArrowRight
} from 'lucide-react';
import './ReportsSection.css';

export default function ReportsSection({ onNavigate }) {
  const reportChapters = [
    {
      icon: <Layers size={18} style={{ color: 'var(--emerald-500)' }} />,
      title: 'Executive LCA & Sustainability Scorecard',
      desc: 'Overall environmental rating (Score: A), baseline compliance benchmarks, and key operational findings.',
    },
    {
      icon: <Flame size={18} style={{ color: 'var(--red-500)' }} />,
      title: 'Scope 1, 2 & 3 Carbon Emissions Breakdown',
      desc: 'Heavy equipment diesel fuel, pyrometallurgical calcination, electrical grid load, and transport logistics.',
    },
    {
      icon: <Droplet size={18} style={{ color: 'var(--blue-500)' }} />,
      title: 'Water Balances & Tailings Safety Metrics',
      desc: 'Freshwater consumption, acid mine drainage (AMD) assessment, process water recycle fraction, and TSF monitoring.',
    },
    {
      icon: <RefreshCw size={18} style={{ color: 'var(--amber-500)' }} />,
      title: 'Circularity Index & Metal Recovery Audit',
      desc: 'Ellen MacArthur MCI metrics, refinery slag reuse, scrap blending, and closed-loop process yields.',
    },
    {
      icon: <ShieldCheck size={18} style={{ color: 'var(--purple-500)' }} />,
      title: 'Standard Compliance & ISO 14044 Verification',
      desc: 'Full alignment with ISO 14040/14044 LCA rules, GHG Protocol Standards, and ICMM reporting disclosures.',
    }
  ];

  const handleGenerateReport = () => {
    if (onNavigate) {
      onNavigate('Signup', '/signup');
    } else {
      window.location.href = '/signup';
    }
  };

  return (
    <section id="reports" className="reports-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Unified Reporting Suite
          </div>
          <h2 className="section-title">Comprehensive Life Cycle Assessment Report</h2>
          <p className="section-desc">
            MineImpact synthesizes your complete operational data — greenhouse gas emissions, energy, water depletion, tailings, and circularity — into a single, standardized, audit-ready ISO 14044 report.
          </p>
        </div>

        {/* Unified Report Layout */}
        <div className="reports-unified-container">
          
          {/* Left Column: Report Chapters / Anatomy */}
          <div className="report-anatomy-card">
            <div className="report-anatomy-header">
              <div className="report-badge-tag">
                <FileText size={15} /> Single Comprehensive Document
              </div>
              <h3>What's Inside Your Audit Report</h3>
              <p>Everything you need for environmental compliance, ESG disclosures, and engineering decisions in one cohesive document.</p>
            </div>

            <div className="report-chapters-list">
              {reportChapters.map((chapter, idx) => (
                <div key={idx} className="report-chapter-item">
                  <div className="chapter-icon-wrapper">
                    {chapter.icon}
                  </div>
                  <div className="chapter-content">
                    <h4>{chapter.title}</h4>
                    <p>{chapter.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Unified Download Console */}
          <div className="report-export-console">
            <div className="console-card-header">
              <div className="cert-pill">
                <Award size={14} /> ISO 14044 & GHG Protocol Certified
              </div>
              <h3>MineImpact LCA Full Audit Report</h3>
              <p className="console-subtitle">Ready-to-export vector PDF including charts, stage breakdowns, and verifiable audit metadata.</p>
            </div>

            {/* Document Spec Summary */}
            <div className="report-spec-grid">
              <div className="spec-item">
                <span className="spec-label">Document Type</span>
                <span className="spec-val">Comprehensive LCA</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Standard</span>
                <span className="spec-val">ISO 14044 / GRI</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Format</span>
                <span className="spec-val">Print-Ready PDF</span>
              </div>
              <div className="spec-item">
                <span className="spec-label">Scope</span>
                <span className="spec-val">Cradle to Gate (1-8)</span>
              </div>
            </div>

            {/* Action CTA Button */}
            <button
              onClick={handleGenerateReport}
              id="btn-generate-report"
              className="btn btn-primary btn-generate-unified"
            >
              <Download size={18} /> Generate & Download Full Report <ArrowRight size={16} />
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}
