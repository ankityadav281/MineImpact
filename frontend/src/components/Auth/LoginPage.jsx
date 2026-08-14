import { useState, useEffect } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react';
import './LoginPage.css';
import { API_BASE_URL } from '../../config/api';

export default function LoginPage({ onNavigate, onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  
  // Validation and API simulation states
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Entrance animations
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  const validateForm = () => {
    const tempErrors = {};
    if (!email) {
      tempErrors.email = 'Please enter a valid email address.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }

    if (!password) {
      tempErrors.password = 'Please enter your password.';
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSignIn = (e) => {
    e.preventDefault();
    setGeneralError('');
    
    if (!validateForm()) return;

    setIsLoading(true);

    fetch(`${API_BASE_URL}/api/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email, password })
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'Invalid email or password. Please try again.');
      }
      return data;
    })
    .then((data) => {
      setIsLoading(false);
      if (onLoginSuccess) {
        onLoginSuccess(data);
      } else {
        onNavigate('Dashboard', '/dashboard');
      }
    })
    .catch((err) => {
      setIsLoading(false);
      setGeneralError(err.message || 'Unable to connect to authentication server. Please try again.');
    });
  };

  const lifecycleStages = [
    { id: 1, name: 'Extraction' },
    { id: 2, name: 'Transportation' },
    { id: 3, name: 'Processing' },
    { id: 4, name: 'Metallurgy' },
    { id: 5, name: 'Manufacturing' },
    { id: 6, name: 'Recycling' },
    { id: 7, name: 'End-of-Life' }
  ];

  const indicators = [
    { icon: 'CO₂', label: 'Carbon Emissions' },
    { icon: '💧', label: 'Water Usage' },
    { icon: '⚡', label: 'Energy Demand' },
    { icon: '♻️', label: 'Waste Streams' },
    { icon: '⛏️', label: 'Resource Depletion' }
  ];

  return (
    <div className="auth-page-container">
      {/* Top Navbar */}
      <header className="auth-header">
        <div className="auth-header-container">
          <div 
            className="auth-brand-logo" 
            onClick={() => onNavigate('Home', '/')}
            title="MineImpact Home"
          >
            <div className="auth-logo-svg-wrapper">
              <svg className="auth-logo-circle" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(52, 211, 153, 0.2)" strokeWidth="3" strokeDasharray="10 6" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--emerald-500)" strokeWidth="3" strokeDasharray="30 180" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="auth-logo-mountain">
                <path d="M3 20h18" />
                <path d="m7 20 4-12 3 4 5-8 2 4" />
              </svg>
            </div>
            <span className="auth-brand-name">
              Mine<span>Impact</span>
            </span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
            <a href="/" onClick={(e) => { e.preventDefault(); onNavigate('Home', '/'); }} className="auth-back-link">
              <ArrowLeft size={16} /> Back to Home
            </a>
            <button 
              onClick={() => onNavigate('Signup', '/signup')}
              className="btn btn-primary"
              style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <div className={`auth-content-grid ${isVisible ? 'fade-in' : ''}`}>
        
        {/* Left Column: Enterprise Branding and Circular LCA */}
        <section className="auth-branding-col">
          <div className="branding-wrapper">
            <span className="platform-tag">Enterprise Assessment Platform</span>
            <h1 className="branding-title">
              Understand Your Impact.<br />Build a More Sustainable Future.
            </h1>
            <p className="branding-description">
              MineImpact helps mining and metallurgy organizations measure, analyze, and understand environmental impacts across the complete lifecycle of materials, processes, and products.
            </p>

            {/* Lifecycle Flow Visual */}
            <div className="lifecycle-visual-container">
              <div className="lifecycle-visual-title-box">
                <span className="visual-title-main">MineImpact</span>
                <span className="visual-title-sub">Lifecycle Assessment</span>
              </div>
              <div className="lifecycle-flow-path">
                {lifecycleStages.map((stage, idx) => (
                  <div key={stage.id} className="lifecycle-flow-node-wrapper">
                    <div className="lifecycle-flow-node">
                      <span className="node-number">{stage.id}</span>
                      <span className="node-text">{stage.name}</span>
                    </div>
                    {idx < lifecycleStages.length - 1 && (
                      <div className="lifecycle-flow-connector">
                        <svg viewBox="0 0 40 10" className="connector-arrow">
                          <path d="M0,5 L35,5 M30,1 L35,5 L30,9" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Sustainability Impact Indicators */}
            <div className="impact-indicators-container">
              <h4 className="indicators-header-title">Impact Core Indicated Variables</h4>
              <div className="indicators-grid">
                {indicators.map((item, idx) => (
                  <div key={idx} className="indicator-chip-card">
                    <span className="indicator-chip-emoji">{item.icon}</span>
                    <div className="indicator-chip-info">
                      <span className="indicator-chip-name">{item.label}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right Column: Login Card Form */}
        <section className="auth-form-col">
          <div className="login-card-container">
            <div className="login-card-header">
              <h2 className="login-card-title">Welcome Back 👋</h2>
              <p className="login-card-subtitle">Sign in to continue to MineImpact</p>
            </div>

            {generalError && (
              <div className="login-alert-danger" role="alert">
                <AlertCircle size={18} />
                <span>{generalError}</span>
              </div>
            )}

            <form onSubmit={handleSignIn} className="login-form">
              {/* Email Address */}
              <div className="login-form-group">
                <label htmlFor="email" className="login-form-label">Email Address</label>
                <div className="login-input-wrapper">
                  <Mail className="login-input-icon" size={18} />
                  <input
                    type="email"
                    id="email"
                    className={`login-form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (errors.email) setErrors({ ...errors, email: '' });
                    }}
                    disabled={isLoading}
                    required
                  />
                </div>
                {errors.email && <span className="login-field-error-text">{errors.email}</span>}
              </div>

              {/* Password */}
              <div className="login-form-group">
                <label htmlFor="password" className="login-form-label">Password</label>
                <div className="login-input-wrapper">
                  <Lock className="login-input-icon" size={18} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    className={`login-form-input ${errors.password ? 'input-error' : ''}`}
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors({ ...errors, password: '' });
                    }}
                    disabled={isLoading}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    disabled={isLoading}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <span className="login-field-error-text">{errors.password}</span>}
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="remember-forgot-row">
                <label className="remember-me-checkbox-container">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={isLoading}
                  />
                  <span className="checkbox-custom"></span>
                  <span className="remember-me-text">Remember me</span>
                </label>
                <a
                  href="/forgot-password"
                  onClick={(e) => { e.preventDefault(); onNavigate('ForgotPassword', '/forgot-password'); }}
                  className="forgot-password-link"
                >
                  Forgot Password?
                </a>
              </div>

              {/* Submit Sign In Button */}
              <button
                type="submit"
                className="btn-signin-submit"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="spinner-icon animate-spin" size={18} />
                    Signing in...
                  </>
                ) : (
                  <>
                    Sign In <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Footer Registration Redirect */}
            <div className="login-card-footer">
              <span className="signup-prompt-text">Don't have a MineImpact account?</span>
              <a
                href="/signup"
                onClick={(e) => { e.preventDefault(); onNavigate('Signup', '/signup'); }}
                className="signup-redirect-link"
              >
                Create an Account
              </a>
            </div>
          </div>
        </section>
      </div>

      {/* Subtle Page Footer */}
      <footer className="auth-footer">
        <div className="auth-footer-container">
          <span className="copyright-text">© 2026 MineImpact. All rights reserved.</span>
          <div className="auth-footer-links">
            <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate('Privacy Policy', '/privacy'); }}>Privacy Policy</a>
            <span className="footer-bullet">•</span>
            <a href="/terms" onClick={(e) => { e.preventDefault(); onNavigate('Terms of Service', '/terms'); }}>Terms of Service</a>
            <span className="footer-bullet">•</span>
            <a href="#help" onClick={(e) => e.preventDefault()}>Help Desk</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
