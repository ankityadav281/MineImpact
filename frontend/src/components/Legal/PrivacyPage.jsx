import { useEffect } from 'react';
import { ShieldCheck, Lock, Info, ArrowLeft, Database, Key } from 'lucide-react';
import './LegalPages.css';

export default function PrivacyPage({ onNavigate }) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const tocItems = [
    { id: 'overview', title: '1. Executive Privacy Overview' },
    { id: 'data-collection', title: '2. Operational Data We Collect' },
    { id: 'data-usage', title: '3. How Data is Utilized' },
    { id: 'proprietary-protection', title: '4. Metallurgy IP Confidentiality' },
    { id: 'encryption-security', title: '5. Security & Encryption' },
    { id: 'data-sharing', title: '6. Third-Party Data Handling' },
    { id: 'retention-rights', title: '7. Retention & Deletion Rights' },
    { id: 'cookies-telemetry', title: '8. Cookies & Telemetry' },
    { id: 'global-compliance', title: '9. GDPR & Global Regulations' },
    { id: 'contact-dpo', title: '10. Data Protection Officer' },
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
              <Lock size={15} /> Privacy & Data Trust
            </div>
          </div>

          <h1 className="legal-title">Privacy Policy</h1>
          <p className="legal-subtitle">
            MineImpact enforces bank-grade security protocols and rigorous data confidentiality safeguards to protect your industrial metallurgy telemetry, process equations, and environmental inventories.
          </p>

          <div className="legal-meta-bar">
            <span><strong>Last Updated:</strong> August 14, 2026</span>
            <span>•</span>
            <span><strong>Framework:</strong> ISO 27001 & SOC 2 Type II</span>
          </div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="container">
        <div className="legal-content-grid">
          
          {/* Left Table of Contents */}
          <aside className="legal-toc-sidebar">
            <div className="legal-toc-header">
              <ShieldCheck size={16} /> Privacy Clauses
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
            
            <section id="overview" className="legal-section-block">
              <h3><span className="legal-section-num">01.</span> Executive Privacy Overview</h3>
              <p>
                At MineImpact, we recognize that mining operations, smelter efficiencies, ore assays, and process energy loads represent highly sensitive commercial assets. This Privacy Policy outlines our uncompromising commitment to keeping your industrial and personal data secure, isolated, and strictly under your control.
              </p>
            </section>

            <section id="data-collection" className="legal-section-block">
              <h3><span className="legal-section-num">02.</span> Operational & Personal Data We Collect</h3>
              <p>We collect and process the following categories of information:</p>
              <ul>
                <li><strong>Corporate Identity:</strong> Name, corporate email address, organization name, enterprise role, and encrypted authentication tokens.</li>
                <li><strong>Assessment Telemetry:</strong> Ore type, mine classification (open pit, underground, in-situ), operational geographical location, and annual production tonnages.</li>
                <li><strong>Process Mass & Energy Streams:</strong> Heavy equipment diesel consumption, calcination emissions, grid electricity inputs, freshwater withdrawals, and tailings chemical compositions.</li>
                <li><strong>Circularity Metrics:</strong> Scrap recycle fractions, slag reuse coefficients, and closed-loop material flows.</li>
              </ul>
            </section>

            <section id="data-usage" className="legal-section-block">
              <h3><span className="legal-section-num">03.</span> How Your Data is Utilized</h3>
              <p>
                We use the data collected strictly for the following operational objectives:
              </p>
              <ul>
                <li>Computing ISO 14040/14044 compliant lifecycle impact metrics.</li>
                <li>Generating verifiable PDF environmental audit disclosures.</li>
                <li>Executing comparative baseline scenario simulations.</li>
                <li>Maintaining workspace security and detecting anomalous API access patterns.</li>
              </ul>
            </section>

            <section id="proprietary-protection" className="legal-section-block">
              <h3><span className="legal-section-num">04.</span> Metallurgy IP & Trade Secret Confidentiality</h3>
              <div className="legal-highlight-box">
                <Key size={20} style={{ color: 'var(--emerald-400)', flexShrink: 0, marginTop: '2px' }} />
                <p>
                  <strong>No Public Model Training:</strong> MineImpact guarantees that your proprietary metallurgical recipes, process chemical balances, and facility yield efficiencies are NEVER shared with competitors or used to train third-party public models without explicit contractual consent.
                </p>
              </div>
              <p>
                All assessment models are executed in isolated, single-tenant containerized database instances.
              </p>
            </section>

            <section id="encryption-security" className="legal-section-block">
              <h3><span className="legal-section-num">05.</span> Data Security & Encryption Standards</h3>
              <p>
                We implement industry-leading technical and physical security mechanisms:
              </p>
              <ul>
                <li><strong>Encryption in Transit:</strong> TLS 1.3 encryption across all client-server communications and REST API endpoints.</li>
                <li><strong>Encryption at Rest:</strong> AES-256 bit encryption on all persistent storage clusters and audit document vector stores.</li>
                <li><strong>Access Control:</strong> Granular role-based access control (RBAC) and automated session termination.</li>
              </ul>
            </section>

            <section id="data-sharing" className="legal-section-block">
              <h3><span className="legal-section-num">06.</span> Third-Party Data Handling</h3>
              <p>
                We do not sell, rent, or commercialize your corporate or environmental data. Data is only transferred to verified sub-processors (such as cloud infrastructure providers) strictly necessary to run calculation servers under strict Data Protection Agreements (DPAs).
              </p>
            </section>

            <section id="retention-rights" className="legal-section-block">
              <h3><span className="legal-section-num">07.</span> Retention & Deletion Rights</h3>
              <p>
                You maintain the absolute right to request complete deletion of your assessment projects, historical compliance logs, and user account records at any time. Upon receiving a verified erasure request, all data is irreversibly expunged from primary clusters within 30 days.
              </p>
            </section>

            <section id="cookies-telemetry" className="legal-section-block">
              <h3><span className="legal-section-num">08.</span> Cookies & Workspace Session Storage</h3>
              <p>
                We use secure, essential session tokens (`localStorage` and HTTP-only authentication tokens) necessary to maintain your logged-in state and protect against Cross-Site Request Forgery (CSRF). We do not use third-party behavioral advertising trackers.
              </p>
            </section>

            <section id="global-compliance" className="legal-section-block">
              <h3><span className="legal-section-num">09.</span> GDPR, CCPA & International Regulations</h3>
              <p>
                MineImpact fully complies with the European Union General Data Protection Regulation (GDPR), California Consumer Privacy Act (CCPA), and global corporate ESG disclosure confidentiality mandates.
              </p>
            </section>

            <section id="contact-dpo" className="legal-section-block">
              <h3><span className="legal-section-num">10.</span> Data Protection Officer (DPO) Contact</h3>
              <p>
                If you have inquiries regarding data handling, audit trails, or wish to exercise your data subject rights, please reach out to our privacy compliance team.
              </p>
            </section>

            <div className="legal-footer-contact">
              <h4 style={{ color: '#ffffff', margin: 0 }}>Privacy & Compliance Office</h4>
              <p style={{ margin: 0, color: '#94a3b8' }}>
                Email our Data Protection Officer directly at <a href="mailto:privacy@mineimpact.io" className="legal-contact-email">privacy@mineimpact.io</a>.
              </p>
            </div>

          </main>

        </div>
      </div>
    </div>
  );
}
