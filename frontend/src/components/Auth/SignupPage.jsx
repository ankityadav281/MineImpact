import { useState, useEffect } from 'react';
import { Building2, User, Mail, Lock, Eye, EyeOff, Check, X, ArrowRight, ArrowLeft, Loader2, AlertCircle, CheckCircle } from 'lucide-react';
import './LoginPage.css'; // Reuses login page layout and styles
import { API_BASE_URL } from '../../config/api';

export default function SignupPage({ onNavigate, onSignupSuccess }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Validation and states
  const [errors, setErrors] = useState({});
  const [generalError, setGeneralError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [touchedFields, setTouchedFields] = useState({});

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 50);
    return () => clearTimeout(timer);
  }, []);

  // Password criteria calculations
  const passLength = password.length >= 8;
  const passUpper = /[A-Z]/.test(password);
  const passLower = /[a-z]/.test(password);
  const passNumber = /[0-9]/.test(password);
  const isPasswordValid = passLength && passUpper && passLower && passNumber;

  // Validation checks on input changes or blur
  const validateField = (field, value) => {
    let err = '';
    if (field === 'fullName') {
      err = !value.trim() ? 'Please enter your organization name.' : '';
    } else if (field === 'email') {
      if (!value) {
        err = 'Please enter a valid corporate email address.';
      } else if (!/\S+@\S+\.\S+/.test(value)) {
        err = 'Please enter a valid corporate email address.';
      }
    } else if (field === 'password') {
      if (!value) {
        err = 'Please enter your password.';
      } else {
        const meetsCriteria = value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /[0-9]/.test(value);
        err = !meetsCriteria ? 'Please create a stronger password.' : '';
      }
    } else if (field === 'confirmPassword') {
      err = value !== password ? 'Passwords do not match.' : '';
    }
    setErrors(prev => ({ ...prev, [field]: err }));
  };

  const handleFullNameChange = (e) => {
    const val = e.target.value;
    setFullName(val);
    if (touchedFields.fullName) {
      validateField('fullName', val);
    }
  };

  const handleEmailChange = (e) => {
    const val = e.target.value;
    setEmail(val);
    // Clear user already exists error immediately when they change email address
    if (generalError) {
      setGeneralError('');
    }
    if (touchedFields.email) {
      validateField('email', val);
    }
  };

  const handlePasswordChange = (e) => {
    const val = e.target.value;
    setPassword(val);
    if (touchedFields.password) {
      validateField('password', val);
    }
    // Re-validate confirm password if it has been touched
    if (touchedFields.confirmPassword && confirmPassword) {
      setErrors(prev => ({ 
        ...prev, 
        confirmPassword: confirmPassword !== val ? 'Passwords do not match.' : '' 
      }));
    }
  };

  const handleConfirmPasswordChange = (e) => {
    const val = e.target.value;
    setConfirmPassword(val);
    if (touchedFields.confirmPassword || val) {
      setErrors(prev => ({ 
        ...prev, 
        confirmPassword: val !== password ? 'Passwords do not match.' : '' 
      }));
    }
  };

  const handleBlur = (field) => {
    setTouchedFields(prev => ({ ...prev, [field]: true }));
    if (field === 'fullName') validateField('fullName', fullName);
    if (field === 'email') validateField('email', email);
    if (field === 'password') validateField('password', password);
    if (field === 'confirmPassword') validateField('confirmPassword', confirmPassword);
  };

  const handleSignUp = (e) => {
    e.preventDefault();
    setGeneralError('');
    setSuccessMessage('');

    // Mark all fields as touched for validation highlight
    const allTouched = { fullName: true, email: true, password: true, confirmPassword: true };
    setTouchedFields(allTouched);

    // Final checks
    const tempErrors = {};
    if (!fullName.trim()) {
      tempErrors.fullName = 'Please enter your full name.';
    }
    if (!email) {
      tempErrors.email = 'Please enter a valid email address.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      tempErrors.email = 'Please enter a valid email address.';
    }
    if (!password) {
      tempErrors.password = 'Please enter your password.';
    } else if (!isPasswordValid) {
      tempErrors.password = 'Please create a stronger password.';
    }
    if (confirmPassword !== password) {
      tempErrors.confirmPassword = 'Passwords do not match.';
    }
    if (!agreeTerms) {
      tempErrors.agreeTerms = 'You must agree to the Terms of Service and Privacy Policy.';
    }

    setErrors(tempErrors);

    if (Object.keys(tempErrors).length > 0) return;

    setIsLoading(true);

    fetch(`${API_BASE_URL}/api/auth/signup`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        fullName,
        email,
        password,
        role: 'Sustainability Lead'
      })
    })
    .then(async (res) => {
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.message || 'An error occurred during registration.');
      }
      return data;
    })
    .then((data) => {
      setIsLoading(false);
      setSuccessMessage('Account created successfully! Redirecting to your dashboard...');
      
      // Redirect to dashboard after success banner
      setTimeout(() => {
        if (onSignupSuccess) {
          onSignupSuccess(data);
        } else {
          onNavigate('Dashboard', '/dashboard');
        }
      }, 1000);
    })
    .catch((err) => {
      setIsLoading(false);
      setGeneralError(err.message || 'Something went wrong while creating your account. Please try again later.');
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
    { icon: '💧', label: 'Water' },
    { icon: '⚡', label: 'Energy' },
    { icon: '♻️', label: 'Waste' },
    { icon: '⛏️', label: 'Resources' }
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
              onClick={() => onNavigate('SignIn', '/signin')}
              className="btn btn-primary"
              style={{ padding: '0.45rem 1.1rem', fontSize: '0.85rem' }}
            >
              Sign In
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
              Start Your Journey Toward Smarter Sustainability.
            </h1>
            <p className="branding-description">
              Create your MineImpact account and begin assessing environmental impacts across the complete lifecycle of mining and metallurgical activities.
            </p>

            {/* Lifecycle Flow Visual */}
            <div className="lifecycle-visual-container" style={{ position: 'relative', overflow: 'hidden' }}>
              <svg className="lifecycle-bg-svg" viewBox="0 0 100 100" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.15 }}>
                <circle cx="50" cy="50" r="42" fill="none" stroke="var(--emerald-500)" strokeWidth="1" strokeDasharray="4 6" className="animate-rotate" style={{ transformOrigin: '50% 50%' }} />
              </svg>

              <div className="lifecycle-visual-title-box" style={{ position: 'relative', zIndex: 1 }}>
                <span className="visual-title-main">MineImpact</span>
                <span className="visual-title-sub">Lifecycle Impact Assessment</span>
              </div>
              <div className="lifecycle-flow-path" style={{ position: 'relative', zIndex: 1 }}>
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
              <h4 className="indicators-header-title">Impact Categories</h4>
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

        {/* Right Column: Register Card Form */}
        <section className="auth-form-col">
          <div className="login-card-container" style={{ maxWidth: '460px' }}>
            <div className="login-card-header">
              <h2 className="login-card-title">Create Your MineImpact Account</h2>
              <p className="login-card-subtitle">Start measuring environmental impact across the lifecycle.</p>
            </div>

            {generalError && (
              <div className="login-alert-danger" role="alert">
                <AlertCircle size={18} style={{ flexShrink: 0 }} />
                <span>
                  {generalError === 'An account with this email address already exists.' ? (
                    <>
                      An account with this email already exists.{' '}
                      <a
                        href="/signin"
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate('SignIn', '/signin');
                        }}
                        style={{ color: '#b91c1c', fontWeight: 700, textDecoration: 'underline', marginLeft: '0.25rem' }}
                      >
                        Sign In
                      </a>
                    </>
                  ) : (
                    generalError
                  )}
                </span>
              </div>
            )}

            {successMessage && (
              <div className="login-alert-success" role="alert">
                <CheckCircle size={18} style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 700 }}>{successMessage}</div>
                  <div style={{ fontSize: '0.8rem', opacity: 0.9 }}>Welcome to MineImpact. Redirecting you to sign in...</div>
                </div>
              </div>
            )}

            <form onSubmit={handleSignUp} className="login-form">
              {/* Organization Name */}
              <div className="login-form-group">
                <label htmlFor="fullName" className="login-form-label">Organization Name</label>
                <div className="login-input-wrapper">
                  <Building2 className="login-input-icon" size={18} />
                  <input
                    type="text"
                    id="fullName"
                    className={`login-form-input ${errors.fullName ? 'input-error' : ''}`}
                    placeholder="Enter organization or enterprise name"
                    value={fullName}
                    onChange={handleFullNameChange}
                    onBlur={() => handleBlur('fullName')}
                    disabled={isLoading || !!successMessage}
                    required
                  />
                </div>
                {errors.fullName && <span className="login-field-error-text">{errors.fullName}</span>}
              </div>

              {/* Email Address */}
              <div className="login-form-group">
                <label htmlFor="email" className="login-form-label">Corporate Email Address</label>
                <div className="login-input-wrapper">
                  <Mail className="login-input-icon" size={18} />
                  <input
                    type="email"
                    id="email"
                    className={`login-form-input ${errors.email ? 'input-error' : ''}`}
                    placeholder="e.g. contact@organization.com"
                    value={email}
                    onChange={handleEmailChange}
                    onBlur={() => handleBlur('email')}
                    disabled={isLoading || !!successMessage}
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
                    placeholder="Create a strong password"
                    value={password}
                    onChange={handlePasswordChange}
                    onBlur={() => handleBlur('password')}
                    disabled={isLoading || !!successMessage}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                    disabled={isLoading || !!successMessage}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && <span className="login-field-error-text">{errors.password}</span>}

                {/* Interactive Password Requirements Checklist */}
                {(password.length > 0 || touchedFields.password) && (
                  <div className="password-requirements-container">
                    <div className="password-requirements-title">Password must contain:</div>
                    <ul className="requirement-list">
                      <li className={`requirement-item ${passLength ? 'valid' : 'invalid'}`}>
                        {passLength ? <Check size={12} /> : <X size={12} />}
                        <span>8 characters</span>
                      </li>
                      <li className={`requirement-item ${passUpper ? 'valid' : 'invalid'}`}>
                        {passUpper ? <Check size={12} /> : <X size={12} />}
                        <span>Uppercase letter</span>
                      </li>
                      <li className={`requirement-item ${passLower ? 'valid' : 'invalid'}`}>
                        {passLower ? <Check size={12} /> : <X size={12} />}
                        <span>Lowercase letter</span>
                      </li>
                      <li className={`requirement-item ${passNumber ? 'valid' : 'invalid'}`}>
                        {passNumber ? <Check size={12} /> : <X size={12} />}
                        <span>One number</span>
                      </li>
                    </ul>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div className="login-form-group">
                <label htmlFor="confirmPassword" className="login-form-label">Confirm Password</label>
                <div className="login-input-wrapper">
                  <Lock className="login-input-icon" size={18} />
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    className={`login-form-input ${errors.confirmPassword ? 'input-error' : ''}`}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    onBlur={() => handleBlur('confirmPassword')}
                    disabled={isLoading || !!successMessage}
                    required
                  />
                  {confirmPassword && confirmPassword === password && !errors.confirmPassword && (
                    <div style={{ position: 'absolute', right: '1rem', color: 'var(--emerald-600)', display: 'flex', alignItems: 'center' }}>
                      <CheckCircle size={18} />
                    </div>
                  )}
                  {confirmPassword && (confirmPassword !== password || errors.confirmPassword) && (
                    <button
                      type="button"
                      className="password-toggle-btn"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                      disabled={isLoading || !!successMessage}
                    >
                      {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  )}
                </div>
                {errors.confirmPassword && <span className="login-field-error-text">{errors.confirmPassword}</span>}
              </div>

              {/* Terms of Service agreement */}
              <div className="remember-forgot-row" style={{ display: 'block', margin: '1rem 0 1.5rem 0' }}>
                <label className="remember-me-checkbox-container" style={{ alignItems: 'flex-start' }}>
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => {
                      setAgreeTerms(e.target.checked);
                      if (errors.agreeTerms) setErrors({ ...errors, agreeTerms: '' });
                    }}
                    disabled={isLoading || !!successMessage}
                  />
                  <span className="checkbox-custom" style={{ marginTop: '3px' }}></span>
                  <span className="remember-me-text" style={{ fontSize: '0.825rem', lineHeight: '1.4' }}>
                    I agree to the MineImpact <a href="/terms" onClick={(e) => { e.preventDefault(); onNavigate('Terms of Service', '/terms'); }} style={{ color: 'var(--emerald-600)', fontWeight: 650 }}>Terms of Service</a> and <a href="/privacy" onClick={(e) => { e.preventDefault(); onNavigate('Privacy Policy', '/privacy'); }} style={{ color: 'var(--emerald-600)', fontWeight: 650 }}>Privacy Policy</a>.
                  </span>
                </label>
                {errors.agreeTerms && <span className="login-field-error-text" style={{ marginTop: '0.5rem' }}>{errors.agreeTerms}</span>}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="btn-signin-submit"
                disabled={isLoading || !agreeTerms || !!successMessage}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="spinner-icon animate-spin" size={18} />
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account <ArrowRight size={18} />
                  </>
                )}
              </button>
            </form>

            {/* Redirect to sign in */}
            <div className="login-card-footer" style={{ marginTop: '1.75rem' }}>
              <span className="signup-prompt-text">Already have a MineImpact account?</span>
              <a
                href="/signin"
                onClick={(e) => { e.preventDefault(); onNavigate('SignIn', '/signin'); }}
                className="signup-redirect-link"
              >
                Sign In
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
