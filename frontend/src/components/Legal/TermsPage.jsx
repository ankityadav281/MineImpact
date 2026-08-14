import { useEffect } from 'react';
import { ShieldCheck, FileText, Info, ArrowLeft } from 'lucide-react';
import './LegalPages.css';

export default function TermsPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tocItems = [
    { id: 'acceptance', title: '1. Acceptance & Governance' },
    { id: 'lca-scope', title: '2. Scope of LCA Assessment' },
    { id: 'account-security', title: '3. Enterprise Accounts & Security' },
    { id: 'data-integrity', title: '4. Operational Data Integrity' },
    { id: 'ip-rights', title: '5. Intellectual Property & Models' },
    { id: 'compliance-standards', title: '6. ISO 14044 Compliance' },
    { id: 'liability', title: '7. Industrial Liability Limitations' },
    { id: 'subscription-api', title: '8. Subscriptions & API Access' },
    { id: 'termination', title: '9. Term & Termination' },
    { id: 'governing-law', title: '10. Jurisdiction & Arbitration' },
  ];

  return (
    <div className="legal-page-wrapper">
      {/* Hero Header */}
      <section className="legal-hero">
        <div className="legal-hero-glow" />
        <div className="container">
          
          <button 
            onClick={() => onNavigate ? onNavigate('Home', '/') : (window.location.href = '/')}
            className="btn btn-light-outline"
            style={{ marginBottom: '1.5rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem' }}
          >
            <ArrowLeft size={16} /> Back to MineImpact
          </button>

          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <div className="legal-badge">
              <FileText size={15} /> Legal Governance
            </div>
          </div>

          <h1 className="legal-title">Terms of Service</h1>
          <p className="legal-subtitle">
            Please read these Terms of Service carefully before utilizing the MineImpact Life Cycle Assessment (LCA) software, calculation engines, and compliance reporting suite.
          </p>

          <div className="legal-meta-bar">
            <span><strong>Effective Date:</strong> August 14, 2026</span>
            <span>•</span>
            <span><strong>Version:</strong> 2.4 Enterprise</span>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="container">
        <div className="legal-content-grid">
          
          {/* Left Table of Contents */}
          <aside className="legal-toc-sidebar">
            <div className="legal-toc-header">
              <ShieldCheck size={16} /> Contents
            </div>
            <nav>
              <ul className="legal-toc-list">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a href={`#${item.id}`} className="legal-toc-link">
                      {item.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Right Detailed Clauses */}
          <main className="legal-body">
            
            <section id="acceptance" className="legal-section-block">
              <h3><span className="legal-section-num">01.</span> Acceptance of Terms & Governance</h3>
              <p>
                By creating an account, accessing the MineImpact dashboard, generating environmental audit disclosures, or using our automated metallurgy lifecycle calculation APIs, you agree to be bound by these Terms of Service and all applicable international trade, environmental, and corporate governance laws.
              </p>
              <p>
                If you are entering into these Terms on behalf of an industrial corporation, mining concessionaire, metallurgical refinery, or academic research institution, you represent and warrant that you possess full corporate authority to bind that entity.
              </p>
            </section>

            <section id="lca-scope" className="legal-section-block">
              <h3><span className="legal-section-num">02.</span> Scope of Industrial LCA Services</h3>
              <p>
                MineImpact provides specialized computational software intended to calculate cradle-to-gate and cradle-to-grave Life Cycle Assessments (LCA) across heavy extraction, mineral processing, chemical beneficiation, pyrometallurgical smelting, and secondary metal circularity.
              </p>
              <ul>
                <li><strong>Dynamic Modeling:</strong> Calculation of Scope 1, 2, and 3 Greenhouse Gas (GHG) footprints.</li>
                <li><strong>Resource Balances:</strong> Quantitative analysis of freshwater intake, recycled water ratios, and tailings storage safety.</li>
                <li><strong>Circularity Audits:</strong> Quantification of secondary scrap blending using the Ellen MacArthur Material Circularity Index (MCI).</li>
                <li><strong>Audit Disclosures:</strong> Instant generation of standardized PDF and vector audit documentation.</li>
              </ul>
            </section>

            <section id="account-security" className="legal-section-block">
              <h3><span className="legal-section-num">03.</span> Enterprise Accounts & Authentication</h3>
              <p>
                Access to private audit repositories requires enterprise authentication. You are solely responsible for maintaining the confidentiality of your session tokens, API keys, and corporate credentials.
              </p>
              <div className="legal-highlight-box">
                <Info size={20} style={{ color: 'var(--emerald-400)', flexShrink: 0, marginTop: '2px' }} />
                <p>
                  Any assessment executed under your authenticated API token or corporate account shall be considered authorized by your organization. You agree to notify MineImpact security immediately of any unauthorized breach.
                </p>
              </div>
            </section>

            <section id="data-integrity" className="legal-section-block">
              <h3><span className="legal-section-num">04.</span> Operational Data Integrity</h3>
              <p>
                MineImpact’s environmental accuracy depends upon the fidelity of process inputs (such as mass stream tonnages, electrical kilowatt-hours, fuel combustion values, and ore assays) entered into the system.
              </p>
              <p>
                You warrant that data provided for environmental assessments does not knowingly misrepresent baseline operational metrics, bypass regulatory disclosures, or violate regional environmental filing requirements.
              </p>
            </section>

            <section id="ip-rights" className="legal-section-block">
              <h3><span className="legal-section-num">05.</span> Intellectual Property & Proprietary Models</h3>
              <p>
                MineImpact, its calculation algorithms, life cycle inventory (LCI) emission databases, user interface architectures, and custom PDF templates remain the exclusive intellectual property of MineImpact Inc.
              </p>
              <p>
                You retain complete, exclusive ownership of your proprietary raw mining telemetry, internal operational coefficients, and generated final audit reports.
              </p>
            </section>

            <section id="compliance-standards" className="legal-section-block">
              <h3><span className="legal-section-num">06.</span> ISO 14044 & Regulatory Alignment</h3>
              <p>
                MineImpact engines are architected to adhere to <strong>ISO 14040:2006</strong> and <strong>ISO 14044:2006</strong> framework standards, alongside the <strong>GHG Protocol Corporate Standard</strong> and <strong>ICMM Mining Principles</strong>.
              </p>
              <p>
                While MineImpact provides audit-grade vector documentation, the formal third-party peer review or independent certification of specific capital project filings remains the responsibility of your appointed environmental auditing body.
              </p>
            </section>

            <section id="liability" className="legal-section-block">
              <h3><span className="legal-section-num">07.</span> Industrial Liability Limitations</h3>
              <p>
                In no event shall MineImpact, its engineers, or data providers be liable for indirect, punitive, or consequential operational damages, capital expenditure losses, or regulatory fines arising from third-party engineering modifications implemented based on software projections.
              </p>
            </section>

            <section id="subscription-api" className="legal-section-block">
              <h3><span className="legal-section-num">08.</span> Subscriptions, Service Levels & API</h3>
              <p>
                Enterprise subscriptions grant continuous access to calculation clusters, real-time comparison engines, and data export endpoints with a 99.9% uptime Service Level Agreement (SLA).
              </p>
            </section>

            <section id="termination" className="legal-section-block">
              <h3><span className="legal-section-num">09.</span> Term & Data Portability</h3>
              <p>
                You may terminate your enterprise workspace at any time. Upon termination, you retain the right to export all historical assessment datasets and PDF dossiers in open vector/JSON formats within 60 calendar days.
              </p>
            </section>

            <section id="governing-law" className="legal-section-block">
              <h3><span className="legal-section-num">10.</span> Jurisdiction & Arbitration</h3>
              <p>
                These Terms shall be governed by and construed in accordance with the laws of international commercial arbitration. Any disputes shall be resolved through binding arbitration proceedings.
              </p>
            </section>

            <div className="legal-footer-contact">
              <h4 style={{ color: '#ffffff', margin: 0 }}>Questions Regarding Our Terms?</h4>
              <p style={{ margin: 0, color: '#94a3b8' }}>
                Contact our Corporate Legal & Governance Division at <a href="mailto:legal@mineimpact.io" className="legal-contact-email">legal@mineimpact.io</a>.
              </p>
            </div>

          </main>

        </div>
      </div>
    </div>
  );
}
