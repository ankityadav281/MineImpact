import { useState } from 'react';
import './CarbonEmissionsChart.css';

export default function CarbonEmissionsChart() {
  const [hoveredSlice, setHoveredSlice] = useState(null);

  const carbonSlices = [
    { name: 'Fuel Combustion', value: 42, color: 'var(--emerald-600)' },
    { name: 'Chemical Reductants', value: 28, color: '#047857' },
    { name: 'Electricity Import', value: 18, color: 'var(--emerald-400)' },
    { name: 'Upstream Logistics', value: 12, color: '#a7f3d0' },
  ];

  return (
    <div className="carbon-chart-grid">
      <div>
        <h3 className="carbon-chart-title">
          Process Carbon Sources
        </h3>
        <p className="carbon-chart-desc">
          Detailed distribution of Scope 1 & 2 carbon outputs. Refining chemical reactions and primary transport represent major optimization hotspots.
        </p>

        <div className="carbon-sources-list">
          {carbonSlices.map((slice, idx) => (
            <div
              key={idx}
              onMouseEnter={() => setHoveredSlice(idx)}
              onMouseLeave={() => setHoveredSlice(null)}
              className={`carbon-source-item ${hoveredSlice === idx ? 'hovered' : ''}`}
            >
              <div className="carbon-source-info">
                <span className="carbon-source-dot" style={{ backgroundColor: slice.color }}></span>
                <span className="carbon-source-name">{slice.name}</span>
              </div>
              <span className="carbon-source-pct">{slice.value}%</span>
            </div>
          ))}
        </div>
      </div>

      {/* Donut graphic */}
      <div className="carbon-svg-container">
        <svg width="200" height="200" viewBox="0 0 200 200">
          <circle cx="100" cy="100" r="70" fill="none" stroke="var(--charcoal-100)" strokeWidth="20" />
          
          {/* Slice 1 (42%) */}
          <circle
            cx="100" cy="100" r="70" fill="none"
            stroke="var(--emerald-600)" strokeWidth={hoveredSlice === 0 ? 26 : 20}
            strokeDasharray="184.7 439.8" strokeDashoffset="0"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-width var(--transition-fast)', cursor: 'pointer' }}
            onMouseEnter={() => setHoveredSlice(0)}
            onMouseLeave={() => setHoveredSlice(null)}
          />
          {/* Slice 2 (28%) */}
          <circle
            cx="100" cy="100" r="70" fill="none"
            stroke="#047857" strokeWidth={hoveredSlice === 1 ? 26 : 20}
            strokeDasharray="123.1 439.8" strokeDashoffset="-184.7"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-width var(--transition-fast)', cursor: 'pointer' }}
            onMouseEnter={() => setHoveredSlice(1)}
            onMouseLeave={() => setHoveredSlice(null)}
          />
          {/* Slice 3 (18%) */}
          <circle
            cx="100" cy="100" r="70" fill="none"
            stroke="var(--emerald-400)" strokeWidth={hoveredSlice === 2 ? 26 : 20}
            strokeDasharray="79.1 439.8" strokeDashoffset="-307.8"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-width var(--transition-fast)', cursor: 'pointer' }}
            onMouseEnter={() => setHoveredSlice(2)}
            onMouseLeave={() => setHoveredSlice(null)}
          />
          {/* Slice 4 (12%) */}
          <circle
            cx="100" cy="100" r="70" fill="none"
            stroke="#a7f3d0" strokeWidth={hoveredSlice === 3 ? 26 : 20}
            strokeDasharray="52.8 439.8" strokeDashoffset="-386.9"
            transform="rotate(-90 100 100)"
            style={{ transition: 'stroke-width var(--transition-fast)', cursor: 'pointer' }}
            onMouseEnter={() => setHoveredSlice(3)}
            onMouseLeave={() => setHoveredSlice(null)}
          />

          {/* Center Cutout Text */}
          <circle cx="100" cy="100" r="58" fill="#ffffff" />
          <text x="100" y="98" textAnchor="middle" fill="var(--charcoal-900)" className="carbon-donut-text-val">
            1,248
          </text>
          <text x="100" y="115" textAnchor="middle" fill="var(--charcoal-400)" className="carbon-donut-text-label">
            kg CO₂e/t
          </text>
        </svg>

        {/* Floating tooltip */}
        {hoveredSlice !== null && (
          <div className="carbon-donut-tooltip">
            <span style={{ fontWeight: 800 }}>{carbonSlices[hoveredSlice].name}:</span> {carbonSlices[hoveredSlice].value}%
          </div>
        )}
      </div>
    </div>
  );
}
