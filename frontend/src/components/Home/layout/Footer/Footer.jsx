import './Footer.css';

export default function Footer({ onNavigate }) {
  const productLinks = [
    { name: 'Assessments', href: '#assessments' },
    { name: 'Lifecycle Analysis', href: '#sustainability' },
    { name: 'Platform Features', href: '#features' },
    { name: 'Comparisons', href: '#comparisons' },
    { name: 'Reports', href: '#reports' },
  ];

  const resourceLinks = [
    { name: 'About MineImpact', href: '#about' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Sustainability', href: '#sustainability' },
    { name: 'Documentation', href: '#docs' },
  ];

  const companyLinks = [
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
    { name: 'Privacy Policy', href: '#privacy' },
    { name: 'Terms', href: '#terms' },
  ];

  const handleLinkClick = (e, name, href) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(name, href);
      } else {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          const navbarHeight = 80;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - navbarHeight;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });
        }
      }
    }
  };

  return (
    <footer className="footer-main">
      <div className="container">
        
        {/* Main Grid */}
        <div className="footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-info">
            <div className="footer-brand-link non-clickable">
              <div className="footer-brand-logo-wrapper">
                <svg viewBox="0 0 100 100" className="footer-brand-logo-circle">
                  <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(52, 211, 153, 0.2)" strokeWidth="3" strokeDasharray="10 6" />
                  <circle cx="50" cy="50" r="44" fill="none" stroke="var(--emerald-500)" strokeWidth="3" strokeDasharray="30 180" strokeLinecap="round" />
                </svg>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="footer-brand-logo-icon">
                  <path d="M3 20h18" />
                  <path d="m7 20 4-12 3 4 5-8 2 4" />
                </svg>
              </div>
              <span className="footer-brand-name">
                Mine<span>Impact</span>
              </span>
            </div>

            <p className="footer-brand-desc">
              MineImpact — Life Cycle Environmental Impact & Sustainability Assessment Platform
            </p>

            <span className="footer-brand-tagline">
              “Measure Impact. Improve Sustainability.”
            </span>
          </div>

          {/* Product Links */}
          <div className="footer-links-col">
            <h4 className="footer-links-title">
              Product
            </h4>
            <ul className="footer-links-list">
              {productLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.name, link.href)}
                    className="footer-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div className="footer-links-col">
            <h4 className="footer-links-title">
              Resources
            </h4>
            <ul className="footer-links-list">
              {resourceLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.name, link.href)}
                    className="footer-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Links */}
          <div className="footer-links-col">
            <h4 className="footer-links-title">
              Company
            </h4>
            <ul className="footer-links-list">
              {companyLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      if (link.href.startsWith('#')) {
                        handleLinkClick(e, link.name, link.href);
                      } else {
                        e.preventDefault();
                        alert(`${link.name} info page would load in production.`);
                      }
                    }}
                    className="footer-link"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Bottom row */}
        <div className="footer-bottom">
          <span>© 2026 MineImpact. All rights reserved.</span>
          
          {/* Social Icons */}
          <div className="footer-socials">
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
              </svg>
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
                <path d="M9 18c-4.51 2-5-2-7-2"></path>
              </svg>
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
