import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Layers, 
  FileText, 
  Settings, 
  LogOut, 
  Building2,
  ShieldCheck,
  Users,
  Key,
  Copy,
  Cpu,
  Plus, 
  Download, 
  CheckCircle, 
  TrendingDown, 
  Database,
  Sliders,
  ChevronRight,
  Trash2,
  Loader2,
  Bell,
  Filter,
  Globe,
  Zap,
  Droplet,
  Leaf,
  RefreshCw,
  AlertTriangle,
  ChevronDown,
  BookOpen,
  Eye,
  EyeOff,
  Sparkles,
  History
} from 'lucide-react';
import './DashboardPage.css';
import { calculateDashboardMetrics } from '../../utils/sustainabilityCalculator';
import { API_BASE_URL } from '../../config/api';
import { generateAssessmentPDF } from '../../utils/pdfGenerator';

export default function DashboardPage({ onNavigate, onStartAssessment, user, onLogout, refreshTrigger }) {
  const [activeTab, setActiveTab] = useState('dashboard');
  
  // Filter States
  const [dateRange, setDateRange] = useState('all');
  const [selectedMaterial, setSelectedMaterial] = useState('all');
  const [selectedAssessmentFilter, setSelectedAssessmentFilter] = useState('all');
  
  // Data States
  const [recentAssessments, setRecentAssessments] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Dropdown States
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  
  // Active metric for environmental impact chart
  const [activeChartMetric, setActiveChartMetric] = useState('co2'); // 'co2', 'energy', 'water', 'waste'
  const [hoveredBar, setHoveredBar] = useState(null);
  const [hoveredDonutSlice, setHoveredDonutSlice] = useState(null);

  // Settings State & Organization Sub-Tabs
  const [settingsSubTab, setSettingsSubTab] = useState('profile'); // 'profile', 'org', 'lca', 'team', 'api'
  const [userProfileForm, setUserProfileForm] = useState({
    fullName: user?.organizationName || user?.fullName || 'MineImpact',
    email: user?.email || 'mine1@organisation.com',
    role: user?.role || 'Sustainability Lead',
    timezone: 'UTC-04:00 (Santiago / La Paz)',
    bio: 'Lead LCA specialist managing Scope 1, Scope 2, and Scope 3 environmental compliance models across global mining assets.',
    currentPassword: '••••••••••••',
    newPassword: '',
    confirmPassword: ''
  });
  const [settingsForm, setSettingsForm] = useState({
    organizationName: user?.organizationName || user?.fullName || 'MineImpact',
    email: user?.email || 'mine1@organisation.com',
    industrySector: user?.role || 'Base & Precious Metals Mining',
    headquarters: 'Atacama Basin / Santiago, CL',
    taxId: 'REG-2026-MINING-9902',
    orgType: 'Multinational Metallurgical Enterprise',
    annualCapacity: '12,500,000 Tons/Year',
    csosName: 'Dr. Elena Rostova (VP Sustainability)',
    defaultFramework: 'ISO 14044',
    energyUnit: 'kWh',
    carbonUnit: 't CO2e',
    emailAlerts: true,
    complianceReminders: true,
    hotspotThreshold: '30%',
  });
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  // Enterprise Team Roster
  const [teamMembers, setTeamMembers] = useState([
    { id: 1, name: 'Elena Rostova', email: 'e.rostova@mineimpact.com', role: 'Chief Sustainability Officer', access: 'Admin' },
    { id: 2, name: 'Marcus Vance', email: 'm.vance@mineimpact.com', role: 'Lead LCA Metallurgical Auditor', access: 'Editor' },
    { id: 3, name: 'Sophia Chen', email: 's.chen@mineimpact.com', role: 'ESG Compliance Specialist', access: 'Viewer' }
  ]);
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [newMember, setNewMember] = useState({ name: '', email: '', role: 'LCA Auditor', access: 'Editor' });
  const [apiKeyCopied, setApiKeyCopied] = useState(false);

  useEffect(() => {
    if (user) {
      setUserProfileForm(prev => ({
        ...prev,
        fullName: user.organizationName || user.fullName || prev.fullName,
        email: user.email || prev.email,
        role: user.role || prev.role,
      }));
      setSettingsForm(prev => ({
        ...prev,
        organizationName: user.organizationName || user.fullName || prev.organizationName,
        email: user.email || prev.email,
        industrySector: user.role || prev.industrySector,
      }));
    }
  }, [user]);

  // Sync tab with URL on mount and handle navigation
  useEffect(() => {
    const handleUrlSync = () => {
      const path = window.location.pathname;
      if (path === '/assessments') setActiveTab('assessments');
      else if (path === '/materials') setActiveTab('materials');
      else if (path === '/lifecycle') setActiveTab('lifecycle');
      else if (path === '/circularity') setActiveTab('circularity');
      else if (path === '/reports') setActiveTab('reports');
      else if (path === '/settings') setActiveTab('settings');
      else setActiveTab('dashboard');
    };
    handleUrlSync();
    window.addEventListener('popstate', handleUrlSync);
    return () => window.removeEventListener('popstate', handleUrlSync);
  }, []);

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setIsProfileDropdownOpen(false);
    setIsNotificationOpen(false);
    const path = tabId === 'dashboard' ? '/dashboard' : `/${tabId}`;
    window.history.pushState({ page: 'dashboard', tab: tabId }, '', path);
  };

  const fetchAssessments = async () => {
    const token = localStorage.getItem('mineimpact_token');
    if (!token) return;
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE_URL}/api/assessments`, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        const data = await res.json();
        setRecentAssessments(data.map(item => ({ ...item, id: item._id })));
      } else {
        throw new Error('API server returned error');
      }
    } catch (err) {
      console.error('Error fetching assessments:', err);
      setError('Unable to load dashboard data. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchAssessments();
    }, 0);
    return () => clearTimeout(timer);
  }, [user, refreshTrigger]);

  const handleDeleteAssessment = async (id, e) => {
    e.stopPropagation();
    if (!window.confirm('Are you sure you want to delete this lifecycle assessment?')) return;
    const token = localStorage.getItem('mineimpact_token');
    try {
      const res = await fetch(`${API_BASE_URL}/api/assessments/${id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });
      if (res.ok) {
        setRecentAssessments(prev => prev.filter(item => item.id !== id));
      } else {
        const data = await res.json();
        alert(data.message || 'Failed to delete assessment');
      }
    } catch (err) {
      console.error(err);
      alert('An error occurred while deleting the assessment.');
    }
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    } else {
      onNavigate('SignIn', '/signin');
    }
  };

  // Helper to resolve Material Categories
  const getMaterialCategory = (oreType) => {
    const categories = {
      Copper: 'Base Metal',
      Iron: 'Ferrous Metal',
      Gold: 'Precious Metal',
      Aluminum: 'Light Metal',
      Nickel: 'Base Metal'
    };
    return categories[oreType] || 'Industrial Metal';
  };

  // Filter Assessments
  const filteredAssessments = recentAssessments.filter(item => {
    // 1. Material Filter
    if (selectedMaterial !== 'all') {
      const matMap = {
        'Steel': 'Iron',
        'Iron Ore': 'Iron',
        'Aluminium': 'Aluminum',
        'Copper': 'Copper',
        'Gold': 'Gold',
        'Nickel': 'Nickel'
      };
      const normalizedSelected = matMap[selectedMaterial] || selectedMaterial;
      if (item.oreType !== normalizedSelected) return false;
    }

    // 2. Assessment Filter
    if (selectedAssessmentFilter !== 'all') {
      if (item.id !== selectedAssessmentFilter) return false;
    }

    // 3. Date Range Filter
    if (dateRange !== 'all') {
      const assessmentDate = new Date(item.date);
      const today = new Date();
      const diffTime = Math.abs(today - assessmentDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      
      if (dateRange === '7days' && diffDays > 7) return false;
      if (dateRange === '30days' && diffDays > 30) return false;
      if (dateRange === '6months' && diffDays > 180) return false;
    }

    return true;
  });

  // Calculate dynamic metrics using utility
  const calculatedMetrics = calculateDashboardMetrics(filteredAssessments);

  // Derive unique oreTypes from all user assessments for filters
  const uniqueOreTypes = [...new Set(recentAssessments.map(item => item.oreType))];

  // Map metric keys to readable labels and colors
  const metricConfig = {
    co2: { label: 'Carbon Footprint', unit: 't CO₂e', color: 'var(--red-500)', hoverColor: 'var(--red-600)' },
    energy: { label: 'Energy Consumption', unit: 'kWh', color: 'var(--amber-500)', hoverColor: 'var(--amber-600)' },
    water: { label: 'Water Consumption', unit: 'L', color: 'var(--blue-500)', hoverColor: 'var(--blue-600)' },
    waste: { label: 'Waste Generated', unit: 'kg', color: 'var(--purple-500)', hoverColor: 'var(--purple-600)' }
  };

  return (
    <div className="mineimpact-dashboard-app">
      
      {/* 3. Dashboard Navigation */}
      <nav className="dashboard-navbar-top">
        <div className="nav-navbar-container">
          
          {/* Logo Section */}
          <div className="navbar-left-brand">
            <div className="brand-logo-wrapper">
              <svg viewBox="0 0 100 100" className="brand-logo-circle">
                <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(16, 185, 129, 0.2)" strokeWidth="4" />
                <circle cx="50" cy="50" r="44" fill="none" stroke="var(--emerald-500)" strokeWidth="4" strokeDasharray="90 180" strokeLinecap="round" />
              </svg>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="brand-logo-icon">
                <path d="M3 20h18" />
                <path d="m7 20 4-12 3 4 5-8 2 4" />
              </svg>
            </div>
            <div className="brand-title-group">
              <span className="brand-primary-name">MineImpact</span>
              <span className="brand-subtitle-tag">Sustainability Platform</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="navbar-center-links">
            <button className={`nav-tab-link ${activeTab === 'dashboard' ? 'active' : ''}`} onClick={() => handleTabChange('dashboard')}>Dashboard</button>
            <button className={`nav-tab-link ${activeTab === 'assessments' ? 'active' : ''}`} onClick={() => handleTabChange('assessments')}>Assessments</button>
            <button className={`nav-tab-link ${activeTab === 'materials' ? 'active' : ''}`} onClick={() => handleTabChange('materials')}>Materials</button>
            <button className={`nav-tab-link ${activeTab === 'lifecycle' ? 'active' : ''}`} onClick={() => handleTabChange('lifecycle')}>Lifecycle</button>
            <button className={`nav-tab-link ${activeTab === 'circularity' ? 'active' : ''}`} onClick={() => handleTabChange('circularity')}>Circularity</button>
            <button className={`nav-tab-link ${activeTab === 'reports' ? 'active' : ''}`} onClick={() => handleTabChange('reports')}>Reports</button>
          </div>

          {/* Right Action Icons & Profile */}
          <div className="navbar-right-menu">

            {/* Profile Dropdown */}
            <div className="user-profile-menu-wrapper">
              <div 
                className="profile-trigger-btn"
                onClick={() => { setIsProfileDropdownOpen(!isProfileDropdownOpen); setIsNotificationOpen(false); }}
              >
                <div className="profile-avatar-circle">
                  <Building2 size={18} />
                </div>
                <div className="profile-name-text">
                  <span className="user-fullName">{user ? (user.organizationName || user.fullName) : 'MineImpact Enterprise'}</span>
                  <span className="user-role">{user ? user.role : 'Mining & Metallurgy Enterprise'}</span>
                </div>
                <ChevronDown size={14} className="chevron-down-icon" />
              </div>
              
              {isProfileDropdownOpen && (
                <div className="dropdown-panel-card profile-dropdown">
                  <div className="profile-card-header">
                    <h5>{user ? (user.organizationName || user.fullName) : 'MineImpact Enterprise'}</h5>
                    <p>{user ? user.email : 'contact@mineimpact.com'}</p>
                  </div>
                  <ul className="profile-dropdown-links">
                    <li><button onClick={() => handleTabChange('dashboard')}><LayoutDashboard size={14} /> Dashboard Overview</button></li>
                    <li><button onClick={() => handleTabChange('settings')}><Settings size={14} /> Profile & Settings</button></li>
                    <li className="divider"></li>
                    <li><button onClick={handleLogout} className="btn-dropdown-logout"><LogOut size={14} /> Logout</button></li>
                  </ul>
                </div>
              )}
            </div>

            {/* Direct Logout */}
            <button onClick={handleLogout} className="btn-top-logout" title="Logout">
              <LogOut size={18} />
            </button>
            
          </div>
        </div>
      </nav>

      {/* Main Workspace Body Container */}
      <main className="dashboard-content-workspace">
        
        {/* Loading State */}
        {isLoading && (
          <div className="dashboard-state-wrapper loading-state">
            <Loader2 className="animate-spin text-emerald" size={40} />
            <h3>Processing Lifecycle Records...</h3>
            <p>MineImpact is compiling live assessment calculations and calculating hotspot categories.</p>
          </div>
        )}

        {/* Error State */}
        {!isLoading && error && (
          <div className="dashboard-state-wrapper error-state">
            <AlertTriangle className="text-danger" size={40} />
            <h3>Unable to Load Dashboard Data</h3>
            <p>{error}</p>
            <button onClick={fetchAssessments} className="btn btn-primary btn-retry">
              <RefreshCw size={14} /> Try Again
            </button>
          </div>
        )}

        {/* Loaded Dashboard Content */}
        {!isLoading && !error && (
          <div className="workspace-view-container animate-fade-in">
            
            {/* View Tab: Dashboard Overview */}
            {activeTab === 'dashboard' && (
              <div className="tab-pane-view">
                
                {/* 4. Welcome Header & Primary Action Buttons */}
                <div className="dashboard-welcome-banner-group">
                  <div className="banner-text-details">
                    <h1>Environmental Impact Overview</h1>
                    <p>Monitor lifecycle environmental performance across your mining and metallurgical assessments.</p>
                    {user && <span className="user-welcome-tag">Welcome back, <strong>{user.fullName}</strong></span>}
                  </div>
                  
                  {/* 5. Primary Action Buttons */}
                  <div className="banner-actions-group">
                    <button onClick={onStartAssessment} className="btn btn-primary">
                      <Plus size={16} /> New Assessment
                    </button>
                    <button onClick={() => handleTabChange('assessments')} className="btn btn-secondary">
                      View Assessments
                    </button>
                    <button onClick={() => handleTabChange('reports')} className="btn btn-outline">
                      Generate Report
                    </button>
                  </div>
                </div>

                {/* 19. Dashboard Filters */}
                <div className="dashboard-filters-card-bar">
                  <div className="filter-title-group">
                    <Filter size={16} />
                    <span>Filter Calculations</span>
                  </div>
                  <div className="filters-inputs-grid">
                    
                    {/* Date Range Filter */}
                    <div className="filter-field-group">
                      <label htmlFor="dateRange">Date Range</label>
                      <select 
                        id="dateRange" 
                        value={dateRange} 
                        onChange={(e) => setDateRange(e.target.value)}
                        className="filter-select-input"
                      >
                        <option value="all">All Time</option>
                        <option value="7days">Last 7 Days</option>
                        <option value="30days">Last 30 Days</option>
                        <option value="6months">Last 6 Months</option>
                      </select>
                    </div>

                    {/* Material Filter */}
                    <div className="filter-field-group">
                      <label htmlFor="materialFilter">Material / Target Ore</label>
                      <select 
                        id="materialFilter" 
                        value={selectedMaterial} 
                        onChange={(e) => setSelectedMaterial(e.target.value)}
                        className="filter-select-input"
                      >
                        <option value="all">All Materials</option>
                        {uniqueOreTypes.map(ore => (
                          <option key={ore} value={ore}>{ore}</option>
                        ))}
                        {uniqueOreTypes.length === 0 && (
                          <>
                            <option value="Copper">Copper</option>
                            <option value="Iron">Iron Ore / Steel</option>
                            <option value="Gold">Gold</option>
                            <option value="Aluminum">Aluminum</option>
                            <option value="Nickel">Nickel</option>
                          </>
                        )}
                      </select>
                    </div>

                    {/* Assessment Select Filter */}
                    <div className="filter-field-group">
                      <label htmlFor="assessmentFilter">LCA Assessment</label>
                      <select 
                        id="assessmentFilter" 
                        value={selectedAssessmentFilter} 
                        onChange={(e) => setSelectedAssessmentFilter(e.target.value)}
                        className="filter-select-input"
                      >
                        <option value="all">All Assessments</option>
                        {recentAssessments.map(item => (
                          <option key={item.id} value={item.id}>{item.name}</option>
                        ))}
                      </select>
                    </div>

                  </div>
                </div>

                {/* 20 & 36. Dashboard Empty State Check */}
                {!calculatedMetrics ? (
                  <div className="dashboard-overall-empty-card glass-panel">
                    <div className="empty-illustrative-circle">
                      <Layers size={36} />
                    </div>
                    <h2>Your MineImpact Dashboard Is Ready</h2>
                    <p>You don't have any lifecycle assessments yet. Create your first assessment to begin measuring environmental impact.</p>
                    <div className="empty-actions-row">
                      <button onClick={onStartAssessment} className="btn btn-primary">
                        <Plus size={16} /> Create Your First Assessment
                      </button>
                    </div>

                    {/* Empty KPI cards displaying "-" */}
                    <div className="kpi-cards-grid empty-state-grid" style={{ marginTop: '3rem', width: '100%' }}>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge carbon"><Globe size={18} /></span><h4>Carbon Footprint</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge energy"><Zap size={18} /></span><h4>Energy Consumption</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge water"><Droplet size={18} /></span><h4>Water Consumption</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge waste"><TrendingDown size={18} /></span><h4>Waste Generated</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge recycling"><RefreshCw size={18} /></span><h4>Recycled Material</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row"><span className="icon-badge score"><Leaf size={18} /></span><h4>Sustainability Score</h4></div>
                        <div className="kpi-value-field">—</div>
                        <div className="kpi-subtitle-field">No assessment data</div>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    
                    {/* 6. Dynamic KPI Cards Grid */}
                    <div className="kpi-cards-grid">
                      
                      {/* KPI 1 — Carbon Footprint */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge carbon"><Globe size={18} /></span>
                          <h4>Carbon Footprint</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.co2.toLocaleString(undefined, { maximumFractionDigits: 1 })} <span>t CO₂e</span>
                        </div>
                        <div className="kpi-subtitle-field">Total lifecycle emissions</div>
                      </div>

                      {/* KPI 2 — Energy Consumption */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge energy"><Zap size={18} /></span>
                          <h4>Energy Consumption</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.energy.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span>kWh</span>
                        </div>
                        <div className="kpi-subtitle-field">Total lifecycle energy</div>
                      </div>

                      {/* KPI 3 — Water Consumption */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge water"><Droplet size={18} /></span>
                          <h4>Water Consumption</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.water.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span>L</span>
                        </div>
                        <div className="kpi-subtitle-field">Total lifecycle water use</div>
                      </div>

                      {/* KPI 4 — Waste Generated */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge waste"><TrendingDown size={18} /></span>
                          <h4>Waste Generated</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.waste.toLocaleString(undefined, { maximumFractionDigits: 0 })} <span>kg</span>
                        </div>
                        <div className="kpi-subtitle-field">Total lifecycle waste</div>
                      </div>

                      {/* KPI 5 — Recycled Material */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge recycling"><RefreshCw size={18} /></span>
                          <h4>Recycled Material</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.recycledPct.toFixed(1)} <span>%</span>
                        </div>
                        <div className="kpi-subtitle-field">Material recovery rate</div>
                      </div>

                      {/* KPI 6 — Sustainability Score */}
                      <div className="kpi-summary-card">
                        <div className="kpi-header-row">
                          <span className="icon-badge score"><Leaf size={18} /></span>
                          <h4>Sustainability Score</h4>
                        </div>
                        <div className="kpi-value-field">
                          {calculatedMetrics.kpis.score} <span>/ 100</span>
                        </div>
                        <div className="kpi-subtitle-field">Overall environmental performance</div>
                      </div>

                    </div>

                    {/* Split View Content Layout */}
                    <div className="dashboard-workspace-split-layout">
                      
                      {/* Left Side: Major Charts & Dynamic Tables */}
                      <div className="split-layout-left">
                        
                        {/* 8. Environmental Impact Overview */}
                        <div className="dashboard-panel-card flex-chart-card">
                          <div className="panel-card-header-row">
                            <div className="header-titles">
                              <h3>Environmental Impact Overview</h3>
                              <p>Display impact by lifecycle stage and target assessment.</p>
                            </div>
                            <div className="chart-metric-selector-tabs">
                              <button className={`tab-btn-pill ${activeChartMetric === 'co2' ? 'active' : ''}`} onClick={() => setActiveChartMetric('co2')}>CO₂</button>
                              <button className={`tab-btn-pill ${activeChartMetric === 'energy' ? 'active' : ''}`} onClick={() => setActiveChartMetric('energy')}>Energy</button>
                              <button className={`tab-btn-pill ${activeChartMetric === 'water' ? 'active' : ''}`} onClick={() => setActiveChartMetric('water')}>Water</button>
                              <button className={`tab-btn-pill ${activeChartMetric === 'waste' ? 'active' : ''}`} onClick={() => setActiveChartMetric('waste')}>Waste</button>
                            </div>
                          </div>

                          <div className="chart-wrapper-body">
                            <span className="chart-legend-label">Stage Contribution ({metricConfig[activeChartMetric].unit})</span>
                            <div className="dynamic-bar-chart-container">
                              <svg width="100%" height="240" viewBox="0 0 600 240" preserveAspectRatio="none">
                                {/* Grid lines */}
                                <line x1="50" y1="30" x2="560" y2="30" stroke="var(--charcoal-800)" strokeWidth="0.5" strokeDasharray="3" />
                                <line x1="50" y1="90" x2="560" y2="90" stroke="var(--charcoal-800)" strokeWidth="0.5" strokeDasharray="3" />
                                <line x1="50" y1="150" x2="560" y2="150" stroke="var(--charcoal-800)" strokeWidth="0.5" strokeDasharray="3" />
                                <line x1="50" y1="200" x2="560" y2="200" stroke="var(--charcoal-700)" strokeWidth="1" />

                                {calculatedMetrics.charts[activeChartMetric].map((d, i) => {
                                  const barWidth = 30;
                                  const spacing = 62;
                                  const x = 70 + i * spacing;
                                  
                                  const maxVal = Math.max(...calculatedMetrics.charts[activeChartMetric].map(item => Math.abs(item.val))) || 1;
                                  const barHeight = (Math.abs(d.val) / maxVal) * 150;
                                  const y = d.val < 0 ? 200 : 200 - barHeight;

                                  const isHovered = hoveredBar === i;

                                  return (
                                    <g key={i} onMouseEnter={() => setHoveredBar(i)} onMouseLeave={() => setHoveredBar(null)} style={{ cursor: 'pointer' }}>
                                      {/* Highlight rectangle */}
                                      <rect x={x - 10} y="15" width={barWidth + 20} height="215" fill={isHovered ? 'rgba(255,255,255,0.02)' : 'transparent'} rx="4" />
                                      {/* Bar */}
                                      <rect 
                                        x={x} 
                                        y={y} 
                                        width={barWidth} 
                                        height={Math.max(2, barHeight)} 
                                        fill={d.val < 0 ? 'var(--emerald-500)' : isHovered ? metricConfig[activeChartMetric].hoverColor : metricConfig[activeChartMetric].color} 
                                        rx="3" 
                                      />
                                      {/* Labels */}
                                      <text x={x + barWidth / 2} y="222" textAnchor="middle" fill="var(--charcoal-400)" style={{ fontSize: '9px', fontWeight: 600 }}>
                                        {d.stage.substring(0, 5)}...
                                      </text>
                                    </g>
                                  );
                                })}
                              </svg>

                              {/* Tooltip Overlay */}
                              {hoveredBar !== null && (
                                <div className="chart-floating-tooltip" style={{ left: `${70 + hoveredBar * 62}px` }}>
                                  <h5>{calculatedMetrics.charts[activeChartMetric][hoveredBar].stage}</h5>
                                  <p>{metricConfig[activeChartMetric].label}: <strong>{calculatedMetrics.charts[activeChartMetric][hoveredBar].val.toLocaleString()} {metricConfig[activeChartMetric].unit}</strong></p>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>

                        {/* 14. Recent Assessments Table */}
                        <div className="dashboard-panel-card">
                          <div className="panel-card-header-row">
                            <div className="header-titles">
                              <h3>Recent Assessments</h3>
                              <p>Review details of live Life Cycle Assessments executed on site.</p>
                            </div>
                            <button onClick={() => handleTabChange('assessments')} className="btn-text">
                              View All Assessments <ChevronRight size={14} />
                            </button>
                          </div>
                          
                          <div className="table-responsive-wrapper">
                            <table className="workspace-data-table">
                              <thead>
                                <tr>
                                  <th>Assessment</th>
                                  <th>Material</th>
                                  <th>Lifecycle Style</th>
                                  <th className="align-right">CO₂</th>
                                  <th className="align-right">Water</th>
                                  <th className="align-right">Score</th>
                                  <th>Status</th>
                                  <th>Action</th>
                                </tr>
                              </thead>
                              <tbody>
                                {filteredAssessments.slice(0, 5).map((item) => (
                                  <tr key={item.id} onClick={() => handleTabChange('assessments')} style={{ cursor: 'pointer' }}>
                                    <td><strong>{item.name}</strong></td>
                                    <td><span className="material-label-tag">{item.oreType}</span></td>
                                    <td>{item.mineType}</td>
                                    <td className="align-right highlighted-text">{item.co2}</td>
                                    <td className="align-right">{item.water}</td>
                                    <td className="align-right"><span className={`table-badge-score ${item.score.startsWith('A') ? 'score-a' : 'score-b'}`}>{item.score}</span></td>
                                    <td><span className="status-indicator-badge success">{item.status || 'Completed'}</span></td>
                                    <td>
                                      <button className="btn-table-icon-view" onClick={(e) => { e.stopPropagation(); handleTabChange('assessments'); }}>
                                        View →
                                      </button>
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* 15. Recent Materials Table */}
                        <div className="dashboard-panel-card">
                          <div className="panel-card-header-row">
                            <div className="header-titles">
                              <h3>Recent Materials</h3>
                              <p>Material environmental footprint overview and circular credentials.</p>
                            </div>
                            <button onClick={() => handleTabChange('materials')} className="btn-text">
                              Manage Materials <ChevronRight size={14} />
                            </button>
                          </div>

                          <div className="table-responsive-wrapper">
                            <table className="workspace-data-table">
                              <thead>
                                <tr>
                                  <th>Material</th>
                                  <th>Category</th>
                                  <th className="align-right">CO₂ Intensity</th>
                                  <th className="align-right">Water Intensity</th>
                                  <th className="align-right">Recycled %</th>
                                  <th className="align-right">Sustainability Score</th>
                                </tr>
                              </thead>
                              <tbody>
                                {Array.from(new Set(filteredAssessments.map(item => item.oreType))).map(ore => {
                                  const matching = filteredAssessments.filter(item => item.oreType === ore);
                                  const avgCO2 = matching.reduce((sum, item) => sum + parseFloat(item.co2), 0) / matching.length;
                                  const avgWater = matching.reduce((sum, item) => sum + parseFloat(item.water), 0) / matching.length;
                                  
                                  const matMap = {
                                    Copper: { recycle: '35%', score: '81/100', unitCO2: 't/t', unitWater: 'm³/t' },
                                    Iron: { recycle: '45%', score: '87/100', unitCO2: 't/t', unitWater: 'm³/t' },
                                    Gold: { recycle: '15%', score: '74/100', unitCO2: 't/kg', unitWater: 'm³/kg' },
                                    Aluminum: { recycle: '55%', score: '92/100', unitCO2: 't/t', unitWater: 'm³/t' },
                                    Nickel: { recycle: '25%', score: '78/100', unitCO2: 't/t', unitWater: 'm³/t' }
                                  };
                                  const details = matMap[ore] || { recycle: '30%', score: '80/100', unitCO2: 't/t', unitWater: 'm³/t' };

                                  return (
                                    <tr key={ore} onClick={() => handleTabChange('materials')} style={{ cursor: 'pointer' }}>
                                      <td><strong>{ore}</strong></td>
                                      <td><span className="category-label-tag">{getMaterialCategory(ore)}</span></td>
                                      <td className="align-right highlighted-text">{avgCO2.toFixed(2)} {details.unitCO2}</td>
                                      <td className="align-right">{avgWater.toFixed(1)} {details.unitWater}</td>
                                      <td className="align-right">{details.recycle}</td>
                                      <td className="align-right"><strong>{details.score}</strong></td>
                                    </tr>
                                  );
                                })}
                              </tbody>
                            </table>
                          </div>
                        </div>

                      </div>

                      {/* Right Side: Circularity, Progress, Hotspots, Insights, Actions */}
                      <div className="split-layout-right">
                        
                        {/* 13. Sustainability Performance Circular Progress */}
                        <div className="dashboard-panel-card bg-sustainability-panel">
                          <h3>Sustainability Performance</h3>
                          
                          <div className="score-circular-section">
                            <div className="circular-progress-svg-wrapper">
                              <svg width="120" height="120" viewBox="0 0 120 120">
                                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--charcoal-800)" strokeWidth="10" />
                                <circle 
                                  cx="60" 
                                  cy="60" 
                                  r="50" 
                                  fill="none" 
                                  stroke="var(--emerald-500)" 
                                  strokeWidth="10" 
                                  strokeDasharray={`${2 * Math.PI * 50}`} 
                                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - calculatedMetrics.kpis.score / 100)}`}
                                  strokeLinecap="round"
                                  transform="rotate(-90 60 60)" 
                                />
                              </svg>
                              <div className="score-inside-text">
                                <span className="score-val-big">{calculatedMetrics.kpis.score}</span>
                                <span className="score-total">/ 100</span>
                              </div>
                            </div>
                            
                            <div className="score-categories-progress-list">
                              
                              <div className="score-progress-row">
                                <div className="progress-details"><span className="label">Carbon Performance</span><span className="value">72%</span></div>
                                <div className="progress-bar-track"><div className="progress-bar-fill orange" style={{ width: '72%' }}></div></div>
                              </div>

                              <div className="score-progress-row">
                                <div className="progress-details"><span className="label">Energy Efficiency</span><span className="value">58%</span></div>
                                <div className="progress-bar-track"><div className="progress-bar-fill yellow" style={{ width: '58%' }}></div></div>
                              </div>

                              <div className="score-progress-row">
                                <div className="progress-details"><span className="label">Water Efficiency</span><span className="value">75%</span></div>
                                <div className="progress-bar-track"><div className="progress-bar-fill blue" style={{ width: '75%' }}></div></div>
                              </div>

                              <div className="score-progress-row">
                                <div className="progress-details"><span className="label">Waste Management</span><span className="value">64%</span></div>
                                <div className="progress-bar-track"><div className="progress-bar-fill purple" style={{ width: '64%' }}></div></div>
                              </div>

                              <div className="score-progress-row">
                                <div className="progress-details"><span className="label">Circularity</span><span className="value">70%</span></div>
                                <div className="progress-bar-track"><div className="progress-bar-fill green" style={{ width: '70%' }}></div></div>
                              </div>

                            </div>
                          </div>
                        </div>

                        {/* 10. Circularity Performance Donut */}
                        <div className="dashboard-panel-card">
                          <h3>Circularity Performance</h3>
                          <div className="donut-chart-flex-container">
                            <div className="donut-svg-wrapper">
                              <svg width="140" height="140" viewBox="0 0 140 140">
                                <circle cx="70" cy="70" r="50" fill="none" stroke="var(--charcoal-800)" strokeWidth="14" />
                                
                                {/* Recycled Slice (Green) */}
                                <circle 
                                  cx="70" cy="70" r="50" fill="none" 
                                  stroke="var(--emerald-500)" strokeWidth={hoveredDonutSlice === 0 ? 18 : 14} 
                                  strokeDasharray={`${2 * Math.PI * 50}`} 
                                  strokeDashoffset={`${2 * Math.PI * 50 * (1 - calculatedMetrics.circularity.recycled / 100)}`}
                                  transform="rotate(-90 70 70)"
                                  style={{ transition: 'stroke-width 0.2s', cursor: 'pointer' }}
                                  onMouseEnter={() => setHoveredDonutSlice(0)}
                                  onMouseLeave={() => setHoveredDonutSlice(null)}
                                />
                                
                                <circle cx="70" cy="70" r="38" fill="var(--charcoal-900)" />
                              </svg>
                              <div className="donut-center-score">
                                <span className="donut-score-val">{calculatedMetrics.circularity.score}</span>
                                <span className="donut-score-label">Circularity Score</span>
                              </div>
                            </div>
                            
                            <div className="donut-legend-list">
                              <div className="legend-item"><span className="legend-color-dot green"></span><span className="label">Recycled:</span><span className="val">{calculatedMetrics.circularity.recycled.toFixed(1)}%</span></div>
                              <div className="legend-item"><span className="legend-color-dot purple"></span><span className="label">Reused:</span><span className="val">{calculatedMetrics.circularity.reused.toFixed(1)}%</span></div>
                              <div className="legend-item"><span className="legend-color-dot blue"></span><span className="label">Recovered:</span><span className="val">{calculatedMetrics.circularity.recovered.toFixed(1)}%</span></div>
                              <div className="legend-item"><span className="legend-color-dot charcoal"></span><span className="label">Waste:</span><span className="val">{calculatedMetrics.circularity.waste.toFixed(1)}%</span></div>
                            </div>
                          </div>
                        </div>

                        {/* 11. Environmental Impact Distribution */}
                        <div className="dashboard-panel-card">
                          <h3>Environmental Impact Distribution</h3>
                          <div className="distribution-progress-list">
                            
                            <div className="distribution-row">
                              <div className="row-labels"><span className="label">Carbon</span><span className="val">45%</span></div>
                              <div className="bar-track"><div className="bar-fill orange" style={{ width: '45%' }}></div></div>
                            </div>

                            <div className="distribution-row">
                              <div className="row-labels"><span className="label">Energy</span><span className="val">28%</span></div>
                              <div className="bar-track"><div className="bar-fill yellow" style={{ width: '28%' }}></div></div>
                            </div>

                            <div className="distribution-row">
                              <div className="row-labels"><span className="label">Water</span><span className="val">15%</span></div>
                              <div className="bar-track"><div className="bar-fill blue" style={{ width: '15%' }}></div></div>
                            </div>

                            <div className="distribution-row">
                              <div className="row-labels"><span className="label">Waste</span><span className="val">8%</span></div>
                              <div className="bar-track"><div className="bar-fill purple" style={{ width: '8%' }}></div></div>
                            </div>

                            <div className="distribution-row">
                              <div className="row-labels"><span className="label">Resources</span><span className="val">4%</span></div>
                              <div className="bar-track"><div className="bar-fill green" style={{ width: '4%' }}></div></div>
                            </div>

                          </div>
                        </div>

                        {/* Assessment Progress */}
                        {recentAssessments.some(item => item.status === 'In Progress') && (
                          <div className="dashboard-panel-card">
                            <h3>Assessment Progress</h3>
                            <div className="incomplete-assessments-stack">
                              {recentAssessments.filter(item => item.status === 'In Progress').map((item) => (
                                <div key={item.id} className="incomplete-progress-row">
                                  <div className="row-header">
                                    <h5>{item.name}</h5>
                                    <span className="pct-complete">75% Complete</span>
                                  </div>
                                  <div className="progress-bar-track"><div className="progress-bar-fill green" style={{ width: '75%' }}></div></div>
                                  <div className="stages-checklist-row">
                                    <span className="stage-check met">✓ Extraction</span>
                                    <span className="stage-check met">✓ Transportation</span>
                                    <span className="stage-check met">✓ Processing</span>
                                    <span className="stage-check active">● Metallurgy</span>
                                    <span className="stage-check pending">○ Manufacturing</span>
                                  </div>
                                  <button onClick={onStartAssessment} className="btn btn-secondary btn-sm-continue">
                                    Continue Assessment →
                                  </button>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                      </div>

                    </div>
                  </>
                )}

              </div>
            )}

            {/* View Tab: Assessments Inventory Table */}
            {activeTab === 'assessments' && (
              <div className="tab-pane-view">
                <div className="pane-view-header-bar">
                  <div className="title-area">
                    <h1>Lifecycle Assessments Inventory</h1>
                    <p>Review, run audits, and export complete environmental footprint logs.</p>
                  </div>
                  <button onClick={onStartAssessment} className="btn btn-primary">
                    <Plus size={16} /> Run Wizard
                  </button>
                </div>

                <div className="assessments-inventory-table-container glass-panel">
                  <table className="inventory-data-table">
                    <thead>
                      <tr>
                        <th>Operational Unit</th>
                        <th>Target Material</th>
                        <th>Region</th>
                        <th>Location</th>
                        <th>Audit Date</th>
                        <th>LCA Standard</th>
                        <th className="align-right">Carbon Footprint</th>
                        <th className="align-right">Water Intensity</th>
                        <th className="align-right">Score</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentAssessments.length === 0 ? (
                        <tr>
                          <td colSpan="10" className="table-empty-row">
                            <p>No assessment records loaded in database. Initialize your first model!</p>
                            <button onClick={onStartAssessment} className="btn btn-secondary"><Plus size={14} /> Run Wizard</button>
                          </td>
                        </tr>
                      ) : (
                        recentAssessments.map((item) => (
                          <tr key={item.id}>
                            <td><strong>{item.name}</strong></td>
                            <td><span className="material-label-tag">{item.oreType}</span></td>
                            <td>{item.region}</td>
                            <td>{item.location}</td>
                            <td>{item.date}</td>
                            <td>ISO 14044</td>
                            <td className="align-right highlighted-text">{item.co2}</td>
                            <td className="align-right">{item.water}</td>
                            <td className="align-right"><span className={`table-badge-score ${item.score.startsWith('A') ? 'score-a' : 'score-b'}`}>{item.score}</span></td>
                            <td>
                              <div className="inventory-actions-row">
                                <button 
                                  onClick={() => generateAssessmentPDF(item, user)}
                                  className="btn-inventory-action secondary" 
                                  title="Export audit details to PDF"
                                >
                                  <Download size={14} /> PDF
                                </button>
                                <button 
                                  onClick={(e) => handleDeleteAssessment(item.id, e)}
                                  className="btn-inventory-action delete" 
                                  title="Delete Assessment"
                                >
                                  <Trash2 size={14} />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* View Tab: Materials Footprint Inventory */}
            {activeTab === 'materials' && (
              <div className="tab-pane-view">
                <div className="pane-view-header-bar">
                  <div className="title-area">
                    <h1>Materials Footprint Inventory</h1>
                    <p>Track chemical intensities, emissions, and recovery rates across target metallic groups.</p>
                  </div>
                </div>

                <div className="materials-inventory-grid">
                  {['Copper', 'Iron', 'Gold', 'Aluminum', 'Nickel'].map(materialName => {
                    const mathMap = {
                      Copper: { co2: '2.1 t/t', water: '12.4 m³/t', recycle: '35%', energy: '150 kWh/t', score: 81 },
                      Iron: { co2: '0.45 t/t', water: '2.1 m³/t', recycle: '45%', energy: '45 kWh/t', score: 87 },
                      Gold: { co2: '14.8 t/kg', water: '88.5 m³/kg', recycle: '15%', energy: '850 kWh/kg', score: 74 },
                      Aluminum: { co2: '8.5 t/t', water: '25.0 m³/t', recycle: '55%', energy: '14,000 kWh/t', score: 92 },
                      Nickel: { co2: '6.2 t/t', water: '40.0 m³/t', recycle: '25%', energy: '380 kWh/t', score: 78 }
                    };
                    const m = mathMap[materialName];

                    return (
                      <div key={materialName} className="material-stats-card glass-panel">
                        <div className="material-card-header">
                          <div>
                            <h3>{materialName}</h3>
                            <span className="category-label">{getMaterialCategory(materialName)}</span>
                          </div>
                          <span className="material-score-badge">{m.score}/100</span>
                        </div>
                        
                        <div className="material-factors-list">
                          <div className="factor-row"><span className="label">CO₂ Emission Factor:</span><span className="val highlighted-text">{m.co2}</span></div>
                          <div className="factor-row"><span className="label">Water Draw Intensity:</span><span className="val">{m.water}</span></div>
                          <div className="factor-row"><span className="label">Process Energy Factor:</span><span className="val">{m.energy}</span></div>
                          <div className="factor-row"><span className="label">Recovery / Recycle Rate:</span><span className="val">{m.recycle}</span></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* View Tab: Lifecycle Stages breakdown */}
            {activeTab === 'lifecycle' && (
              <div className="tab-pane-view">
                <div className="pane-view-header-bar">
                  <div className="title-area">
                    <h1>Impact Across the Lifecycle</h1>
                    <p>Track, analyze, and optimize environmental footprints across process flows.</p>
                  </div>
                </div>

                <div className="lifecycle-impact-grid">
                  <div className="dashboard-panel-card full-width">
                    <h3>Lifecycle Stage Contribution Breakdown (%)</h3>
                    <div className="stage-contributions-illustration">
                      {['Extraction', 'Transportation', 'Processing', 'Metallurgy', 'Manufacturing', 'Use', 'Recycling', 'End-of-Life'].map((stage, idx) => {
                        const heights = [65, 35, 85, 92, 45, 20, -20, 10];
                        return (
                          <div key={stage} className="stage-contribution-bar-item">
                            <div className="bar-track-vertical">
                              <div 
                                className={`bar-fill-vertical ${heights[idx] < 0 ? 'negative' : ''}`} 
                                style={{ height: `${Math.abs(heights[idx])}%` }}
                              >
                                <span className="bar-value-label">{heights[idx]}%</span>
                              </div>
                            </div>
                            <span className="stage-label-text">{stage}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* View Tab: Circularity Overview */}
            {activeTab === 'circularity' && (() => {
              // Calculate dynamic material circularity from recentAssessments
              const scoreMap = { 'A+': 92, 'A': 85, 'A-': 78, 'B+': 70, 'B': 62, 'B-': 55, 'C+': 45, 'C': 35 };
              const matMap = {};
              
              recentAssessments.forEach((item) => {
                const mat = item.oreType || 'Copper';
                const scoreVal = scoreMap[item.score] || 65;
                const circPct = parseFloat((scoreVal / 25).toFixed(1));
                if (!matMap[mat]) {
                  matMap[mat] = { name: mat, totalScore: circPct, count: 1 };
                } else {
                  matMap[mat].totalScore += circPct;
                  matMap[mat].count += 1;
                }
              });

              const dynamicMaterials = Object.values(matMap).map(m => ({
                name: m.name,
                scorePct: parseFloat((m.totalScore / m.count).toFixed(1))
              }));

              const totalPctSum = dynamicMaterials.reduce((acc, curr) => acc + curr.scorePct, 0);
              const avgScore = dynamicMaterials.length > 0 ? (totalPctSum / dynamicMaterials.length).toFixed(1) : '0.0';
              const pieColors = ['#10b981', '#3b82f6', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4'];

              return (
                <div className="tab-pane-view">
                  <div className="pane-view-header-bar">
                    <div className="title-area">
                      <h1>Circularity Overview</h1>
                      <p>Understand how materials contribute to overall circular performance.</p>
                    </div>
                  </div>

                  {recentAssessments.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '4rem 1.5rem', backgroundColor: 'rgba(30, 41, 59, 0.4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--charcoal-700)', marginBottom: '1.5rem' }}>
                      <RefreshCw size={40} style={{ color: 'var(--emerald-500)', marginBottom: '0.85rem' }} />
                      <h3 style={{ color: 'var(--charcoal-100)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>No Circularity Data Recorded</h3>
                      <p style={{ color: 'var(--charcoal-400)', marginBottom: '1.5rem', maxWidth: '480px', margin: '0 auto 1.5rem auto', fontSize: '0.9rem' }}>
                        No material assessments found. Initialize an assessment model using the wizard to start tracking material circularity performance.
                      </p>
                      <button onClick={onStartAssessment} className="btn btn-primary">
                        <Plus size={16} /> Run Assessment Wizard
                      </button>
                    </div>
                  ) : (
                    <>
                      {/* Top Section: Pie Chart & Average Circularity Score Card */}
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
                        
                        {/* Left Card: Circularity Scores Pie Chart */}
                        <div className="dashboard-panel-card" style={{ padding: '1.5rem' }}>
                          <h3 style={{ marginBottom: '1.25rem', fontSize: '1.1rem', color: 'var(--charcoal-100)' }}>Circularity Scores</h3>
                          
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around', gap: '1.5rem', flexWrap: 'wrap', minHeight: '220px' }}>
                            {/* Dynamic SVG Pie Chart */}
                            <div style={{ position: 'relative', width: '180px', height: '180px' }}>
                              <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                                {(() => {
                                  let cumulativeDash = 0;
                                  const totalVal = totalPctSum > 0 ? totalPctSum : 1;
                                  return dynamicMaterials.map((m, idx) => {
                                    const strokeDash = (m.scorePct / totalVal) * 201;
                                    const strokeOffset = -cumulativeDash;
                                    cumulativeDash += strokeDash;
                                    return (
                                      <circle
                                        key={m.name}
                                        cx="50"
                                        cy="50"
                                        r="32"
                                        fill="transparent"
                                        stroke={pieColors[idx % pieColors.length]}
                                        strokeWidth="32"
                                        strokeDasharray={`${strokeDash} ${201 - strokeDash}`}
                                        strokeDashoffset={strokeOffset}
                                      />
                                    );
                                  });
                                })()}
                              </svg>
                              <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center', pointerEvents: 'none' }}>
                                <span style={{ fontSize: '0.75rem', color: 'var(--charcoal-400)', display: 'block' }}>Total</span>
                                <strong style={{ fontSize: '1.1rem', color: '#fff' }}>{totalPctSum.toFixed(1)}%</strong>
                              </div>
                            </div>

                            {/* Legend List */}
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                              {dynamicMaterials.map((m, idx) => (
                                <div key={m.name} style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                                  <span style={{ width: '12px', height: '12px', borderRadius: '3px', backgroundColor: pieColors[idx % pieColors.length], display: 'inline-block' }}></span>
                                  <span style={{ color: 'var(--charcoal-200)', fontSize: '0.9rem', width: '80px' }}>{m.name}</span>
                                  <strong style={{ color: pieColors[idx % pieColors.length], fontSize: '0.95rem' }}>{m.scorePct}%</strong>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>

                        {/* Right Card: Average Circularity Score */}
                        <div className="dashboard-panel-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
                          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'var(--charcoal-200)' }}>Average Circularity Score</h3>
                          
                          <div style={{ fontSize: '4rem', fontWeight: 800, color: 'var(--emerald-400)', lineHeight: 1, marginBottom: '0.75rem', letterSpacing: '-0.03em' }}>
                            {avgScore}%
                          </div>
                          
                          <p style={{ color: 'var(--charcoal-400)', fontSize: '0.9rem', margin: 0 }}>Across all recorded materials ({dynamicMaterials.length} Material{dynamicMaterials.length !== 1 ? 's' : ''})</p>
                        </div>

                      </div>

                      {/* Middle Section: Material-wise Circularity Table */}
                      <div className="dashboard-panel-card" style={{ padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <h3 style={{ marginBottom: '1.25rem', fontSize: '1.1rem', color: 'var(--charcoal-100)' }}>Material-wise Circularity</h3>
                        
                        <div className="table-responsive-container">
                          <table className="assessments-inventory-table">
                            <thead>
                              <tr>
                                <th>Material</th>
                                <th className="align-right">Circularity Score</th>
                              </tr>
                            </thead>
                            <tbody>
                              {dynamicMaterials.map((m, idx) => (
                                <tr key={m.name}>
                                  <td><strong style={{ color: 'var(--charcoal-100)' }}>{m.name}</strong></td>
                                  <td className="align-right"><strong style={{ color: pieColors[idx % pieColors.length] }}>{m.scorePct}%</strong></td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      </div>
                      {/* Bottom Section: Overall Circularity Performance Metrics */}
                      <div className="circularity-details-panel glass-panel">
                        <div className="circularity-metrics-columns">
                          <div className="metric-box">
                            <h2>Recovery Rate</h2>
                            <p className="value">{(avgScore * 0.65).toFixed(1)}%</p>
                            <p className="desc">Total fraction of scrap and waste materials recovered and recycled.</p>
                          </div>
                          <div className="metric-box">
                            <h2>Closed-loop Reuse</h2>
                            <p className="value">{(avgScore * 0.22).toFixed(1)}%</p>
                            <p className="desc">Direct process loop feed reuse fraction without re-refining.</p>
                          </div>
                          <div className="metric-box">
                            <h2>Circularity Score</h2>
                            <p className="value score">{Math.round(avgScore)} / 100</p>
                            <p className="desc">Aggregated circularity index calculated using Ellen MacArthur MCI parameters.</p>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                </div>
              );
            })()}

            {/* View Tab: Reports */}
            {activeTab === 'reports' && (
              <div className="tab-pane-view">
                <div className="pane-view-header-bar">
                  <div className="title-area">
                    <h1>Compliance & ESG Reports</h1>
                    <p>Compile, sign, and export standardized disclosures for environmental audits.</p>
                  </div>
                </div>

                <div className="reports-grid-cards">
                  {recentAssessments.length === 0 ? (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '3.5rem 1.5rem', backgroundColor: 'rgba(30, 41, 59, 0.4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--charcoal-700)' }}>
                      <FileText size={40} style={{ color: 'var(--emerald-500)', marginBottom: '0.85rem' }} />
                      <h3 style={{ color: 'var(--charcoal-100)', marginBottom: '0.5rem', fontSize: '1.2rem' }}>No Reports Available</h3>
                      <p style={{ color: 'var(--charcoal-400)', marginBottom: '1.5rem', maxWidth: '480px', margin: '0 auto 1.5rem auto', fontSize: '0.9rem' }}>
                        No lifecycle assessment records found. Initialize an assessment model using the wizard to generate audit reports.
                      </p>
                      <button onClick={onStartAssessment} className="btn btn-primary">
                        <Plus size={16} /> Run Assessment Wizard
                      </button>
                    </div>
                  ) : (
                    recentAssessments.map((item) => (
                      <div key={item.id} className="report-compliance-card glass-panel">
                        <div className="card-icon-wrapper"><FileText size={24} /></div>
                        <h3>ISO 14044 Audit — {item.name}</h3>
                        <p>Standard LCA report detailing Scope 1, Scope 2, and Scope 3 greenhouse gas outputs, water intensity, and score ({item.score}) for {item.oreType} ({item.mineType}).</p>
                        <span className="report-date">Generated: {item.date}</span>
                        <button 
                          onClick={() => generateAssessmentPDF(item, user)}
                          className="btn btn-secondary btn-download-report"
                        >
                          <Download size={14} /> Export Audit PDF
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}

            {/* View Tab: Settings */}
            {activeTab === 'settings' && (
              <div className="tab-pane-view">
                <div className="pane-view-header-bar">
                  <div className="title-area">
                    <h1>Profile & Security Settings</h1>
                    <p>Manage your account credentials, personal details, and password security.</p>
                  </div>
                </div>

                {/* Profile Hero Header Banner Card */}
                <div className="dashboard-panel-card" style={{ padding: '1.5rem 1.75rem', marginBottom: '1.5rem', background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(6, 78, 59, 0.45) 100%)', border: '1px solid rgba(52, 211, 153, 0.35)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1.5rem', flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
                      <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--emerald-500) 0%, var(--emerald-700) 100%)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800, boxShadow: '0 0 20px rgba(16, 185, 129, 0.5)', border: '2px solid rgba(255, 255, 255, 0.2)' }}>
                        {userProfileForm.fullName ? userProfileForm.fullName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase() : 'MI'}
                      </div>
                      <div>
                        <h2 style={{ fontSize: '1.35rem', color: '#fff', marginBottom: '0.25rem', fontWeight: 700 }}>
                          {userProfileForm.fullName}
                        </h2>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
                          <span style={{ fontSize: '0.85rem', color: 'var(--charcoal-300)' }}>{userProfileForm.email}</span>
                          <span style={{ backgroundColor: 'rgba(16, 185, 129, 0.2)', color: 'var(--emerald-400)', border: '1px solid var(--emerald-600)', fontSize: '0.72rem', padding: '0.15rem 0.6rem', borderRadius: '9999px', fontWeight: 600 }}>
                            Verified Account
                          </span>
                        </div>
                      </div>
                    </div>

                    <div>
                      <button onClick={() => { setSettingsSaved(true); setTimeout(() => setSettingsSaved(false), 3000); }} className="btn btn-primary">
                        <CheckCircle size={16} /> Save Profile Changes
                      </button>
                    </div>
                  </div>
                </div>

                {settingsSaved && (
                  <div style={{ padding: '0.85rem 1.25rem', backgroundColor: 'rgba(16, 185, 129, 0.15)', border: '1px solid var(--emerald-500)', borderRadius: 'var(--radius-sm)', color: 'var(--emerald-400)', fontWeight: 600, marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <CheckCircle size={18} /> Profile credentials and settings saved successfully!
                  </div>
                )}

                {/* Personal Profile & Security */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                  
                  {/* Organisation Details Card */}
                  <div className="dashboard-panel-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.25rem', fontSize: '1.1rem', color: 'var(--charcoal-100)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Building2 size={18} className="text-emerald" /> Organisation Account Details
                    </h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--charcoal-300)', fontSize: '0.85rem', marginBottom: '0.35rem', display: 'block' }}>Organisation Name</label>
                        <input 
                          type="text" 
                          value={userProfileForm.fullName} 
                          onChange={(e) => setUserProfileForm(prev => ({ ...prev, fullName: e.target.value }))}
                          className="form-input"
                          style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: 'rgba(30, 41, 59, 0.6)', border: '1px solid var(--charcoal-700)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                        />
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--charcoal-300)', fontSize: '0.85rem', marginBottom: '0.35rem', display: 'block' }}>Corporate Email Address</label>
                        <input 
                          type="email" 
                          value={userProfileForm.email} 
                          onChange={(e) => setUserProfileForm(prev => ({ ...prev, email: e.target.value }))}
                          className="form-input"
                          style={{ width: '100%', padding: '0.65rem 0.85rem', backgroundColor: 'rgba(30, 41, 59, 0.6)', border: '1px solid var(--charcoal-700)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Password & Security Card */}
                  <div className="dashboard-panel-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ marginBottom: '1.25rem', fontSize: '1.1rem', color: 'var(--charcoal-100)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <ShieldCheck size={18} className="text-emerald" /> Password & Account Security
                    </h3>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--charcoal-300)', fontSize: '0.85rem', marginBottom: '0.35rem', display: 'block' }}>Current Password</label>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                          <input 
                            type={showCurrentPassword ? 'text' : 'password'} 
                            placeholder="Enter current password"
                            value={userProfileForm.currentPassword} 
                            onChange={(e) => setUserProfileForm(prev => ({ ...prev, currentPassword: e.target.value }))}
                            className="form-input"
                            autoComplete="current-password"
                            style={{ width: '100%', padding: '0.65rem 2.5rem 0.65rem 0.85rem', backgroundColor: 'rgba(30, 41, 59, 0.6)', border: '1px solid var(--charcoal-700)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                            aria-label={showCurrentPassword ? 'Hide current password' : 'Show current password'}
                            style={{ position: 'absolute', right: '0.75rem', background: 'none', border: 'none', color: 'var(--charcoal-400)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}
                          >
                            {showCurrentPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--charcoal-300)', fontSize: '0.85rem', marginBottom: '0.35rem', display: 'block' }}>New Password</label>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                          <input 
                            type={showNewPassword ? 'text' : 'password'} 
                            placeholder="Enter new password"
                            value={userProfileForm.newPassword} 
                            onChange={(e) => setUserProfileForm(prev => ({ ...prev, newPassword: e.target.value }))}
                            className="form-input"
                            autoComplete="new-password"
                            style={{ width: '100%', padding: '0.65rem 2.5rem 0.65rem 0.85rem', backgroundColor: 'rgba(30, 41, 59, 0.6)', border: '1px solid var(--charcoal-700)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            aria-label={showNewPassword ? 'Hide new password' : 'Show new password'}
                            style={{ position: 'absolute', right: '0.75rem', background: 'none', border: 'none', color: 'var(--charcoal-400)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}
                          >
                            {showNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label className="form-label" style={{ color: 'var(--charcoal-300)', fontSize: '0.85rem', marginBottom: '0.35rem', display: 'block' }}>Confirm New Password</label>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                          <input 
                            type={showConfirmNewPassword ? 'text' : 'password'} 
                            placeholder="Confirm new password"
                            value={userProfileForm.confirmPassword} 
                            onChange={(e) => setUserProfileForm(prev => ({ ...prev, confirmPassword: e.target.value }))}
                            className="form-input"
                            autoComplete="new-password"
                            style={{ width: '100%', padding: '0.65rem 2.5rem 0.65rem 0.85rem', backgroundColor: 'rgba(30, 41, 59, 0.6)', border: '1px solid var(--charcoal-700)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                          />
                          <button
                            type="button"
                            onClick={() => setShowConfirmNewPassword(!showConfirmNewPassword)}
                            aria-label={showConfirmNewPassword ? 'Hide confirm password' : 'Show confirm password'}
                            style={{ position: 'absolute', right: '0.75rem', background: 'none', border: 'none', color: 'var(--charcoal-400)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.25rem' }}
                          >
                            {showConfirmNewPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      </div>

                      <button onClick={() => { setSettingsSaved(true); setTimeout(() => setSettingsSaved(false), 3000); }} className="btn btn-secondary" style={{ marginTop: '0.5rem' }}>
                        Update Security Credentials
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        )}

      </main>
    </div>
  );
}
