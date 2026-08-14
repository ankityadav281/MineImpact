import './DashboardKPIs.css';

export default function DashboardKPIs() {
  return (
    <div className="grid-4 dashboard-kpis-grid">
      
      {/* Score Card */}
      <div className="kpi-card">
        <div className="kpi-circle-wrapper">
          78
        </div>
        <div>
          <h4 className="kpi-label">
            Sustainability Score
          </h4>
          <p className="kpi-title">
            78 / 100
          </p>
          <span className="kpi-change-tag">
            +2.4% vs benchmark
          </span>
        </div>
      </div>

      {/* Carbon KPI */}
      <div className="kpi-card-col">
        <h4 className="kpi-label">
          Carbon Footprint
        </h4>
        <p className="kpi-title-large">
          1,248 <span>kg CO₂e</span>
        </p>
        <span className="kpi-change-tag">
          -120kg post-optimization
        </span>
      </div>

      {/* Energy KPI */}
      <div className="kpi-card-col">
        <h4 className="kpi-label">
          Energy Consumption
        </h4>
        <p className="kpi-title-large">
          4,820 <span>kWh</span>
        </p>
        <span className="kpi-change-tag">
          72% renewable share
        </span>
      </div>

      {/* Water & Waste KPI */}
      <div className="kpi-card-col">
        <h4 className="kpi-label">
          Water & Waste
        </h4>
        <div className="kpi-water-waste-row">
          <div className="kpi-water-col">
            <span className="kpi-sublabel">WATER</span>
            <p className="kpi-subval">12,450 L</p>
          </div>
          <div className="kpi-waste-col">
            <span className="kpi-sublabel">WASTE</span>
            <p className="kpi-subval">860 kg</p>
          </div>
        </div>
      </div>

    </div>
  );
}
