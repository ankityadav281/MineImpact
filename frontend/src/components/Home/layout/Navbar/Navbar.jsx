import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onStartAssessment, currentPage = 'home', onNavigate, user }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Sustainability', href: '#sustainability' },
  ];

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    if (onNavigate) {
      onNavigate(link.name, link.href);
    } else {
      const targetElement = document.querySelector(link.href);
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
  };

  return (
    <>
      <header className={`navbar-header ${isScrolled ? 'scrolled' : 'not-scrolled'}`}>
        <div className="container navbar-container">
          {/* Logo Section */}
          <div
            className="navbar-logo-link non-clickable"
            id="nav-logo-link"
          >
            <div className="navbar-logo-svg-wrapper">
              {/* Lifecycle circle */}
              <svg className="animate-pulse-ring navbar-logo-circle" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(52, 211, 153, 0.3)" strokeWidth="3" strokeDasharray="10 6" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--emerald-500)" strokeWidth="3" strokeDasharray="30 180" strokeLinecap="round" />
              </svg>
              {/* Mountain/Mining Symbol */}
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="navbar-logo-mountain">
                <path d="M3 20h18" />
                <path d="m7 20 4-12 3 4 5-8 2 4" />
                <path d="M11 13H5l-1 7h13" />
              </svg>
            </div>
            <div className="navbar-logo-text-wrapper">
              <span className="navbar-brand-name">
                Mine<span>Impact</span>
              </span>
              <span className="navbar-brand-sub">
                Life Cycle Sustainability Platform
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="navbar-nav desktop-only">
            <ul className="navbar-nav-list">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                    className={`navbar-nav-link ${
                      (link.name === 'About' && currentPage === 'about') ||
                      (link.name === 'Home' && currentPage === 'home')
                        ? 'active'
                        : ''
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right Action Buttons */}
          <div className="navbar-actions desktop-only">
            {user ? (
              <button
                onClick={(e) => handleLinkClick(e, { name: 'Dashboard', href: '/dashboard' })}
                id="btn-dashboard-nav"
                className="btn btn-primary"
              >
                Dashboard
              </button>
            ) : (
              <>
                <button
                  onClick={(e) => handleLinkClick(e, { name: 'SignIn', href: '/signin' })}
                  id="btn-login"
                  className="navbar-btn-login"
                >
                  SignIn
                </button>
                <button
                  onClick={(e) => handleLinkClick(e, { name: 'Signup', href: '/signup' })}
                  id="btn-signup-nav"
                  className="btn btn-primary"
                >
                  SignUp
                </button>
              </>
            )}
          </div>

          {/* Hamburger Icon for Mobile */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="navbar-mobile-toggle"
            aria-label="Toggle menu"
            id="mobile-menu-toggle"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer Overlay */}
      {isMobileMenuOpen && (
        <div id="mobile-drawer-overlay" className="navbar-mobile-drawer">
          <ul className="navbar-mobile-drawer-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link)}
                  className={`navbar-mobile-drawer-link ${
                    (link.name === 'About' && currentPage === 'about') ||
                    (link.name === 'Home' && currentPage === 'home')
                      ? 'active'
                      : ''
                  }`}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="navbar-mobile-drawer-actions">
            {user ? (
              <button
                onClick={(e) => handleLinkClick(e, { name: 'Dashboard', href: '/dashboard' })}
                className="btn btn-primary navbar-mobile-drawer-btn-start"
                style={{ width: '100%', justifyContent: 'center' }}
              >
                Dashboard <ArrowRight size={16} />
              </button>
            ) : (
              <>
                <button
                  onClick={(e) => handleLinkClick(e, { name: 'SignIn', href: '/signin' })}
                  className="navbar-mobile-drawer-btn-login"
                >
                  SignIn
                </button>
                <button
                  onClick={(e) => handleLinkClick(e, { name: 'Signup', href: '/signup' })}
                  className="btn btn-primary navbar-mobile-drawer-btn-start"
                >
                  SignUp <ArrowRight size={16} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
