import { useState, useEffect } from 'react';
import Navbar from './components/Home/layout/Navbar/Navbar';
import HeroSection from './components/Home/sections/Hero/HeroSection';
import StatsSection from './components/Home/sections/Stats/StatsSection';
import ProblemSection from './components/Home/sections/Problem/ProblemSection';
import SolutionSection from './components/Home/sections/Solution/SolutionSection';
import LifecycleSection from './components/Home/sections/Lifecycle/LifecycleSection';
import ImpactCategoriesSection from './components/Home/sections/ImpactCategories/ImpactCategoriesSection';
import HowItWorksSection from './components/Home/sections/HowItWorks/HowItWorksSection';
import SustainabilityInsightsSection from './components/Home/sections/Sustainability/SustainabilityInsightsSection';
import ReportsSection from './components/Home/sections/Reports/ReportsSection';
import UserTypesSection from './components/Home/sections/UserTypes/UserTypesSection';
import BenefitsSection from './components/Home/sections/Benefits/BenefitsSection';
import CTASection from './components/Home/sections/CTA/CTASection';
import Footer from './components/Home/layout/Footer/Footer';
import AssessmentWizard from './components/Home/features/AssessmentWizard/AssessmentWizard';
import AboutPage from './components/About/AboutPage';
import TermsPage from './components/Legal/TermsPage';
import PrivacyPage from './components/Legal/PrivacyPage';
import LoginPage from './components/Auth/LoginPage';
import SignupPage from './components/Auth/SignupPage';
import ForgotPasswordPage from './components/Auth/ForgotPasswordPage';
import DashboardPage from './components/Dashboard/DashboardPage';
import { API_BASE_URL } from './config/api';

function App() {
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => localStorage.getItem('mineimpact_token'));
  const [assessmentRefreshTrigger, setAssessmentRefreshTrigger] = useState(0);
  const [currentPage, setCurrentPage] = useState(() => {
    const path = window.location.pathname;
    if (path === '/signin' || path === '/login') return 'signin';
    if (path === '/signup') return 'signup';
    if (path === '/forgot-password') return 'forgot-password';
    if (['/dashboard', '/assessments', '/materials', '/lifecycle', '/circularity', '/reports', '/settings'].includes(path)) return 'dashboard';
    if (path === '/about') return 'about';
    if (path === '/terms' || path === '/terms-of-service') return 'terms';
    if (path === '/privacy' || path === '/privacy-policy') return 'privacy';
    return 'home';
  });

  const navigate = (page, path) => {
    setCurrentPage(page);
    window.history.pushState({ page }, '', path);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  // Dynamic document title update based on active page
  useEffect(() => {
    const titles = {
      home: 'MineImpact | Life Cycle Sustainability Platform',
      about: 'About Us | MineImpact',
      terms: 'Terms of Service | MineImpact',
      privacy: 'Privacy Policy | MineImpact',
      dashboard: 'Dashboard | MineImpact',
      signin: 'Sign In | MineImpact',
      signup: 'Sign Up | MineImpact',
      'forgot-password': 'Forgot Password | MineImpact',
    };
    document.title = titles[currentPage] || 'MineImpact | Life Cycle Sustainability Platform';
  }, [currentPage]);

  // Verify and fetch user details if token exists
  useEffect(() => {
    if (token) {
      fetch(`${API_BASE_URL}/api/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      })
      .then(res => {
        if (!res.ok) throw new Error('Token verification failed');
        return res.json();
      })
      .then(data => {
        setUser(data);
      })
      .catch(err => {
        console.error('Session verification error:', err);
        localStorage.removeItem('mineimpact_token');
        setToken(null);
        setUser(null);
        if (currentPage === 'dashboard') {
          setTimeout(() => navigate('signin', '/signin'), 0);
        }
      });
    } else if (currentPage === 'dashboard') {
      setTimeout(() => navigate('signin', '/signin'), 0);
    }
  }, [token, currentPage]);

  const handleLoginSuccess = (userData) => {
    localStorage.setItem('mineimpact_token', userData.token);
    setToken(userData.token);
    setUser(userData);
    navigate('dashboard', '/dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('mineimpact_token');
    setToken(null);
    setUser(null);
    navigate('signin', '/signin');
  };

  const handleStartAssessment = () => {
    if (!token) {
      navigate('signin', '/signin');
    } else {
      setIsWizardOpen(true);
    }
  };

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname;
      if (path === '/signin' || path === '/login') setCurrentPage('signin');
      else if (path === '/signup') setCurrentPage('signup');
      else if (path === '/forgot-password') setCurrentPage('forgot-password');
      else if (['/dashboard', '/assessments', '/materials', '/lifecycle', '/circularity', '/reports', '/settings'].includes(path)) setCurrentPage('dashboard');
      else if (path === '/about') setCurrentPage('about');
      else if (path === '/terms' || path === '/terms-of-service') setCurrentPage('terms');
      else if (path === '/privacy' || path === '/privacy-policy') setCurrentPage('privacy');
      else setCurrentPage('home');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleNavigate = (name, href) => {
    if (name === 'About' || name === 'About MineImpact') {
      navigate('about', '/about');
    } else if (name === 'Terms' || name === 'Terms of Service' || href === '/terms' || href === '#terms' || href === '/terms-of-service') {
      navigate('terms', '/terms');
    } else if (name === 'Privacy' || name === 'Privacy Policy' || href === '/privacy' || href === '#privacy' || href === '/privacy-policy') {
      navigate('privacy', '/privacy');
    } else if (name === 'Login' || name === 'SignIn') {
      navigate('signin', '/signin');
    } else if (name === 'Signup' || name === 'CreateAccount') {
      navigate('signup', '/signup');
    } else if (name === 'ForgotPassword') {
      navigate('forgot-password', '/forgot-password');
    } else if (['Dashboard', 'Assessments', 'Materials', 'Lifecycle', 'Circularity', 'Reports', 'Settings'].includes(name)) {
      if (!token) {
        navigate('signin', '/signin');
      } else {
        const path = name === 'Dashboard' ? '/dashboard' : `/${name.toLowerCase()}`;
        navigate('dashboard', path);
      }
    } else if (name === 'Home' || name === 'Logo' || href === '#home' || href === '/') {
      setCurrentPage('home');
      window.history.pushState({ page: 'home' }, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentPage('home');
      window.history.pushState({ page: 'home' }, '', '/');
      setTimeout(() => {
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
      }, 50);
    }
  };

  const isGlobalLayout = currentPage === 'home' || currentPage === 'about' || currentPage === 'terms' || currentPage === 'privacy';

  return (
    <>
      {isGlobalLayout && (
        <Navbar 
          onStartAssessment={handleStartAssessment} 
          currentPage={currentPage}
          onNavigate={handleNavigate}
          user={user}
        />
      )}
      
      <main style={{ flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        {currentPage === 'signin' && (
          <LoginPage onNavigate={handleNavigate} onLoginSuccess={handleLoginSuccess} />
        )}
        {currentPage === 'signup' && (
          <SignupPage onNavigate={handleNavigate} onSignupSuccess={handleLoginSuccess} />
        )}
        {currentPage === 'forgot-password' && (
          <ForgotPasswordPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'terms' && (
          <TermsPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'privacy' && (
          <PrivacyPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'dashboard' && (
          <DashboardPage 
            onNavigate={handleNavigate} 
            onStartAssessment={handleStartAssessment}
            user={user}
            onLogout={handleLogout}
            refreshTrigger={assessmentRefreshTrigger}
          />
        )}
        {currentPage === 'about' && (
          <AboutPage 
            onStartAssessment={handleStartAssessment} 
            onNavigate={handleNavigate} 
          />
        )}
        {currentPage === 'home' && (
          <>
            <HeroSection onStartAssessment={handleStartAssessment} onNavigate={handleNavigate} />
            <StatsSection />
            <ProblemSection />
            <SolutionSection />
            <LifecycleSection />
            <ImpactCategoriesSection />
            <HowItWorksSection />
            <SustainabilityInsightsSection />
            <ReportsSection onNavigate={handleNavigate} />
            <UserTypesSection />
            <BenefitsSection />
            <CTASection onStartAssessment={handleStartAssessment} onNavigate={handleNavigate} />
          </>
        )}
      </main>

      {isGlobalLayout && <Footer onNavigate={handleNavigate} />}

      <AssessmentWizard 
        isOpen={isWizardOpen} 
        onClose={() => setIsWizardOpen(false)} 
        token={token}
        onAssessmentCreated={() => setAssessmentRefreshTrigger(prev => prev + 1)}
        onNavigate={handleNavigate}
      />
    </>
  );
}

export default App;
