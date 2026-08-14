import { ArrowRight } from 'lucide-react';
import './ComparisonResultPanel.css';

export default function ComparisonResultPanel({ scenarioA, scenarioB, onStartAssessment }) {
  const getPercentageChange = (valB, valA) => {
    const diff = valB - valA;
    const pct = Math.round((diff / valA) * 100);
    return pct >= 0 ? `+${pct}%` : `${pct}%`;
  };

  return (
    <div className="comparison-results-panel">
      <h3 className="comparison-results-title">
        Real-Time Impact Comparison
      </h3>

      <div className="comparison-metrics-list">
        
        {/* Overall Score Progress Bars */}
        <div>
          <div className="comparison-metric-header">
            <span className="comparison-metric-name">Overall Sustainability Index (Score)</span>
            <div className="comparison-metric-values">
              <span className="comparison-metric-val-a">A: {scenarioA.score}</span>
              <span className="comparison-metric-val-b">B: {scenarioB.score}</span>
            </div>
          </div>
          <div className="comparison-metric-bars">
            <div className="comparison-bar-bg">
              <div className="comparison-bar-a" style={{ width: `${scenarioA.score}%` }} />
            </div>
            <div className="comparison-bar-bg">
              <div className="comparison-bar-b score" style={{ width: `${scenarioB.score}%` }} />
            </div>
          </div>
        </div>

        {/* CO2 Emissions comparison */}
        <div>
          <div className="comparison-metric-header" style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
            <span className="comparison-metric-name" style={{ color: 'var(--charcoal-600)' }}>Carbon Emissions (kg CO₂e / ton)</span>
            <div className="comparison-metric-values" style={{ gap: '1.25rem' }}>
              <span className="comparison-metric-val-a">A: {scenarioA.co2}</span>
              <span className="comparison-metric-val-b">B: {scenarioB.co2} ({getPercentageChange(scenarioB.co2, scenarioA.co2)})</span>
            </div>
          </div>
          <div className="comparison-metric-bars-sm">
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-a" style={{ width: '100%' }} />
            </div>
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-b co2" style={{ width: `${(scenarioB.co2 / scenarioA.co2) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Energy Consumption comparison */}
        <div>
          <div className="comparison-metric-header" style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
            <span className="comparison-metric-name" style={{ color: 'var(--charcoal-600)' }}>Energy Consumption (kWh / ton)</span>
            <div className="comparison-metric-values" style={{ gap: '1.25rem' }}>
              <span className="comparison-metric-val-a">A: {scenarioA.energy}</span>
              <span className="comparison-metric-val-b">B: {scenarioB.energy} ({getPercentageChange(scenarioB.energy, scenarioA.energy)})</span>
            </div>
          </div>
          <div className="comparison-metric-bars-sm">
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-a" style={{ width: '100%' }} />
            </div>
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-b energy" style={{ width: `${(scenarioB.energy / scenarioA.energy) * 100}%` }} />
            </div>
          </div>
        </div>

        {/* Water Consumption comparison */}
        <div>
          <div className="comparison-metric-header" style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
            <span className="comparison-metric-name" style={{ color: 'var(--charcoal-600)' }}>Water Footprint (Liters / ton)</span>
            <div className="comparison-metric-values" style={{ gap: '1.25rem' }}>
              <span className="comparison-metric-val-a">A: {scenarioA.water}</span>
              <span className="comparison-metric-val-b">B: {scenarioB.water} ({getPercentageChange(scenarioB.water, scenarioA.water)})</span>
            </div>
          </div>
          <div className="comparison-metric-bars-sm">
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-a" style={{ width: '100%' }} />
            </div>
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-b water" style={{ width: `${Math.min((scenarioB.water / scenarioA.water) * 100, 100)}%` }} />
            </div>
          </div>
        </div>

        {/* Waste comparison */}
        <div>
          <div className="comparison-metric-header" style={{ fontSize: '0.8rem', marginBottom: '0.35rem' }}>
            <span className="comparison-metric-name" style={{ color: 'var(--charcoal-600)' }}>Waste Rock & Solid Generation (kg / ton)</span>
            <div className="comparison-metric-values" style={{ gap: '1.25rem' }}>
              <span className="comparison-metric-val-a">A: {scenarioA.waste}</span>
              <span className="comparison-metric-val-b">B: {scenarioB.waste} ({getPercentageChange(scenarioB.waste, scenarioA.waste)})</span>
            </div>
          </div>
          <div className="comparison-metric-bars-sm">
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-a" style={{ width: '100%' }} />
            </div>
            <div className="comparison-bar-bg-sm">
              <div className="comparison-bar-b waste" style={{ width: `${(scenarioB.waste / scenarioA.waste) * 100}%` }} />
            </div>
          </div>
        </div>

      </div>

      {/* CTA action */}
      <div className="comparison-results-footer">
        <button
          onClick={onStartAssessment}
          id="btn-compare-scenarios"
          className="btn btn-outline"
        >
          Compare Scenarios <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
