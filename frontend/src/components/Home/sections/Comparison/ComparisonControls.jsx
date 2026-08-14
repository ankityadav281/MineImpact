import { Sliders, ToggleLeft, ToggleRight } from 'lucide-react';
import './ComparisonControls.css';

export default function ComparisonControls({
  powerSource,
  setPowerSource,
  scrapBlend,
  setScrapBlend,
  waterRecycle,
  setWaterRecycle,
}) {
  return (
    <div className="comparison-controls-panel">
      <div className="comparison-controls-header">
        <Sliders size={20} className="text-accent" />
        <h3 className="comparison-controls-title">
          Configure Scenario B
        </h3>
      </div>

      <p className="comparison-controls-intro">
        Adjust parameters in real-time to simulate process optimization and trace the resulting environmental footprint.
      </p>

      {/* Parameter 1: Power Source */}
      <div className="comparison-control-group">
        <label className="comparison-control-label">
          Electrical Power Source
        </label>
        <div className="comparison-power-grid">
          <button
            onClick={() => setPowerSource('grid')}
            className={`comparison-power-btn ${powerSource === 'grid' ? 'active-grid' : 'inactive'}`}
          >
            Standard Grid
          </button>
          <button
            onClick={() => setPowerSource('green')}
            className={`comparison-power-btn ${powerSource === 'green' ? 'active-green' : 'inactive'}`}
          >
            Green Hydropower
          </button>
        </div>
      </div>

      {/* Parameter 2: Scrap Blend Slider */}
      <div className="comparison-control-group">
        <div className="comparison-slider-row">
          <label className="comparison-control-label">
            Recycled Scrap Blend
          </label>
          <span className="comparison-slider-val">
            {scrapBlend}%
          </span>
        </div>
        <input
          type="range"
          min="0"
          max="50"
          step="5"
          value={scrapBlend}
          onChange={(e) => setScrapBlend(parseInt(e.target.value))}
          className="comparison-slider"
        />
        <span className="comparison-control-help">
          Bypasses raw smelting inputs to reuse metals.
        </span>
      </div>

      {/* Parameter 3: Closed-loop Water Recycling Toggle */}
      <div className="comparison-toggle-row">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.15rem' }}>
          <label className="comparison-control-label">
            Closed-loop Water Circuit
          </label>
          <span className="comparison-control-help">
            Recycles 85% of discharge tailings water.
          </span>
        </div>
        <button
          onClick={() => setWaterRecycle(!waterRecycle)}
          className="comparison-toggle-btn"
          style={{ color: waterRecycle ? 'var(--emerald-400)' : 'var(--charcoal-400)' }}
        >
          {waterRecycle ? <ToggleRight size={38} /> : <ToggleLeft size={38} />}
        </button>
      </div>

    </div>
  );
}
