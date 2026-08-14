import { useState } from 'react';
import './ResourceTrendsChart.css';

export default function ResourceTrendsChart() {
  const [hoveredPoint, setHoveredPoint] = useState(null);

  const trendData = [
    { month: 'Jan', energy: 4100, water: 10200 },
    { month: 'Feb', energy: 4300, water: 11100 },
    { month: 'Mar', energy: 3800, water: 9800 },
    { month: 'Apr', energy: 4820, water: 12450 },
  ];

  return (
    <div className="trends-chart-container">
      <h3 className="trends-chart-title">
        Audited Water & Energy Monthly Metrics
      </h3>

      {/* SVG Line Chart */}
      <div className="trends-chart-wrapper">
        <svg width="100%" height="180" viewBox="0 0 600 180" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="50" y1="20" x2="550" y2="20" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="75" x2="550" y2="75" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="130" x2="550" y2="130" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="160" x2="550" y2="160" stroke="var(--charcoal-300)" strokeWidth="1" />

          {/* Months labels */}
          {trendData.map((d, i) => (
            <text key={i} x={80 + i * 150} y="175" textAnchor="middle" fill="var(--charcoal-500)" style={{ fontSize: '11px', fontWeight: 600 }}>
              {d.month}
            </text>
          ))}

          {/* Energy Line */}
          <path
            d="M 80,102.5 L 230,85 L 380,127.5 L 530,30"
            fill="none"
            stroke="var(--emerald-600)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Energy points */}
          {trendData.map((d, i) => {
            const x = 80 + i * 150;
            const yValues = [102.5, 85, 127.5, 30];
            const isHovered = hoveredPoint === `energy-${i}`;

            return (
              <circle
                key={`e-p-${i}`}
                cx={x}
                cy={yValues[i]}
                r={isHovered ? 7 : 5}
                fill="var(--emerald-600)"
                stroke="#ffffff"
                strokeWidth="2"
                style={{ cursor: 'pointer', transition: 'all 0.15s' }}
                onMouseEnter={() => setHoveredPoint(`energy-${i}`)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            );
          })}

          {/* Water Line */}
          <path
            d="M 80,116 L 230,80.5 L 380,131.8 L 530,27.5"
            fill="none"
            stroke="#3b82f6"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Water points */}
          {trendData.map((d, i) => {
            const x = 80 + i * 150;
            const yValues = [116, 80.5, 131.8, 27.5];
            const isHovered = hoveredPoint === `water-${i}`;

            return (
              <circle
                key={`w-p-${i}`}
                cx={x}
                cy={yValues[i]}
                r={isHovered ? 7 : 5}
                fill="#3b82f6"
                stroke="#ffffff"
                strokeWidth="2"
                style={{ cursor: 'pointer', transition: 'all 0.15s' }}
                onMouseEnter={() => setHoveredPoint(`water-${i}`)}
                onMouseLeave={() => setHoveredPoint(null)}
              />
            );
          })}
        </svg>

        {/* Tooltip Overlay */}
        {hoveredPoint !== null && (
          <div
            className="trends-chart-tooltip"
            style={{
              left: `${80 + parseInt(hoveredPoint.split('-')[1]) * 150}px`,
            }}
          >
            <p className="trends-chart-tooltip-title">
              {trendData[parseInt(hoveredPoint.split('-')[1])].month} Metrics
            </p>
            {hoveredPoint.startsWith('energy') ? (
              <p className="trends-chart-tooltip-metric">Energy: <span style={{ color: 'var(--emerald-400)', fontWeight: 700 }}>{trendData[parseInt(hoveredPoint.split('-')[1])].energy} kWh</span></p>
            ) : (
              <p className="trends-chart-tooltip-metric">Water: <span style={{ color: '#60a5fa', fontWeight: 700 }}>{trendData[parseInt(hoveredPoint.split('-')[1])].water} L</span></p>
            )}
          </div>
        )}

        {/* Legend */}
        <div className="trends-chart-legend">
          <div className="trends-chart-legend-item">
            <span className="trends-chart-legend-line-energy"></span>
            <span style={{ color: 'var(--charcoal-700)' }}>Energy Consumption (kWh)</span>
          </div>
          <div className="trends-chart-legend-item">
            <span className="trends-chart-legend-line-water"></span>
            <span style={{ color: 'var(--charcoal-700)' }}>Water Footprint (Liters)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
