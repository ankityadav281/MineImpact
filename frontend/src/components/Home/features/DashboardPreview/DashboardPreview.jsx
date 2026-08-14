import { useState } from 'react';
import { BarChart4, PieChart, TrendingUp, Info, ArrowRight } from 'lucide-react';
import DashboardKPIs from './DashboardKPIs';
import StageComparisonChart from './StageComparisonChart';
import CarbonEmissionsChart from './CarbonEmissionsChart';
import ResourceTrendsChart from './ResourceTrendsChart';
import './DashboardPreview.css';

export default function DashboardPreview({ onStartAssessment }) {
  const [activeTab, setActiveTab] = useState('stages'); // 'stages', 'carbon', 'trends'

  return (
    <section id="dashboard-preview" className="dashboard-section">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Platform Demo
          </div>
          <h2 className="section-title">Your Sustainability Dashboard</h2>
          <p className="section-desc">
            Interact with our simulated assessment workspace. View overall performance scores, resource footprint breakdowns, and stage-by-stage audits.
          </p>
        </div>

        {/* Dashboard Frame */}
        <div className="glass-panel dashboard-panel">
          {/* Dashboard Header Bar */}
          <div className="dashboard-header-bar">
            <div className="dashboard-header-logo-group">
              <div className="dashboard-header-dot"></div>
              <span className="dashboard-header-title">
                MineImpact Workspace
              </span>
              <span className="dashboard-header-tag">
                Demo Session
              </span>
            </div>
            <div className="dashboard-header-notice">
              <Info size={14} className="text-accent" />
              <span>Demonstration data representing optimized copper-alloy production.</span>
            </div>
          </div>

          {/* Core Panel Content */}
          <div className="dashboard-body">
            
            {/* Top Row: KPI Cards */}
            <DashboardKPIs />

            {/* Bottom Section: Tabs + Visualizer */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1.5rem' }}>
              
              {/* Tab Selector Buttons */}
              <div className="dashboard-tabs-container">
                <button
                  onClick={() => setActiveTab('stages')}
                  className={`dashboard-tab-btn ${activeTab === 'stages' ? 'active' : 'inactive'}`}
                >
                  <BarChart4 size={16} /> Lifecycle Stage Comparison
                </button>
                <button
                  onClick={() => setActiveTab('carbon')}
                  className={`dashboard-tab-btn ${activeTab === 'carbon' ? 'active' : 'inactive'}`}
                >
                  <PieChart size={16} /> Carbon Emissions Breakdown
                </button>
                <button
                  onClick={() => setActiveTab('trends')}
                  className={`dashboard-tab-btn ${activeTab === 'trends' ? 'active' : 'inactive'}`}
                >
                  <TrendingUp size={16} /> Resource Consumption Trends
                </button>
              </div>

              {/* Chart Viewer Area */}
              <div className="dashboard-chart-viewer">
                
                {/* TAB 1: Lifecycle Stage Comparisons Bar Chart */}
                {activeTab === 'stages' && <StageComparisonChart />}

                {/* TAB 2: Carbon Emissions Breakdown Doughnut */}
                {activeTab === 'carbon' && <CarbonEmissionsChart />}

                {/* TAB 3: Line Chart Trends */}
                {activeTab === 'trends' && <ResourceTrendsChart />}

              </div>
            </div>

            {/* Bottom Actions */}
            <div className="dashboard-footer">
              <button
                onClick={onStartAssessment}
                id="btn-dashboard-assessment"
                className="btn btn-primary"
                style={{ padding: '0.8rem 1.6rem' }}
              >
                Start an Assessment <ArrowRight size={16} />
              </button>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
