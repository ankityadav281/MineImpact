import { useState } from 'react';
import './StageComparisonChart.css';

export default function StageComparisonChart() {
  const [hoveredBar, setHoveredBar] = useState(null);

  const stageData = [
    { stage: 'Extraction', impact: 65, co2: '320 kg', water: '2,800 L' },
    { stage: 'Transport', impact: 35, co2: '180 kg', water: '120 L' },
    { stage: 'Processing', impact: 85, co2: '490 kg', water: '6,200 L' },
    { stage: 'Metallurgy', impact: 92, co2: '580 kg', water: '3,100 L' },
    { stage: 'Manufacturing', impact: 45, co2: '210 kg', water: '950 L' },
    { stage: 'Recycling', impact: -20, co2: '-150 kg', water: '-380 L' },
  ];

  return (
    <div className="stage-chart-container">
      <h3 className="stage-chart-title">
        Environmental Impact Intensity by Stage (%)
      </h3>
      
      {/* SVG Bar Chart */}
      <div className="stage-chart-wrapper">
        <svg width="100%" height="200" viewBox="0 0 600 200" preserveAspectRatio="none">
          {/* Grid lines */}
          <line x1="50" y1="20" x2="580" y2="20" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="70" x2="580" y2="70" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="120" x2="580" y2="120" stroke="var(--charcoal-200)" strokeWidth="0.5" strokeDasharray="3" />
          <line x1="50" y1="170" x2="580" y2="170" stroke="var(--charcoal-200)" strokeWidth="1" />

          {/* Bars rendering */}
          {stageData.map((d, i) => {
            const barWidth = 40;
            const spacing = 80;
            const x = 70 + i * spacing;
            // Convert impact (-20 to 100) to height coordinates in SVG (height=200)
            // base line is at y=170
            const maxVal = 100;
            const barHeight = (d.impact / maxVal) * 140; 
            const y = 170 - barHeight;

            const isHovered = hoveredBar === i;

            return (
              <g
                key={i}
                onMouseEnter={() => setHoveredBar(i)}
                onMouseLeave={() => setHoveredBar(null)}
                style={{ cursor: 'pointer' }}
              >
                {/* Background highlight pill */}
                <rect
                  x={x - 10}
                  y="10"
                  width={barWidth + 20}
                  height="180"
                  fill={isHovered ? 'rgba(16, 185, 129, 0.05)' : 'transparent'}
                  rx="8"
                  style={{ transition: 'all 0.2s' }}
                />
                
                {/* Actual bar */}
                <rect
                  x={x}
                  y={d.impact < 0 ? 170 : y}
                  width={barWidth}
                  height={Math.abs(barHeight)}
                  fill={d.impact < 0 ? '#10b981' : isHovered ? 'var(--emerald-600)' : 'var(--charcoal-800)'}
                  rx="4"
                  className="stage-chart-bar-rect"
                />

                {/* Label */}
                <text
                  x={x + barWidth / 2}
                  y="190"
                  textAnchor="middle"
                  fill="var(--charcoal-500)"
                  className="stage-chart-bar-text"
                >
                  {d.stage}
                </text>

                {/* Value Label */}
                <text
                  x={x + barWidth / 2}
                  y={d.impact < 0 ? 170 + Math.abs(barHeight) + 12 : y - 6}
                  textAnchor="middle"
                  fill={isHovered ? 'var(--emerald-600)' : 'var(--charcoal-800)'}
                  className="stage-chart-bar-val"
                >
                  {d.impact}%
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip Overlay */}
        {hoveredBar !== null && (
          <div
            className="stage-chart-tooltip"
            style={{
              left: `${90 + hoveredBar * 80}px`,
            }}
          >
            <p className="stage-chart-tooltip-title">{stageData[hoveredBar].stage}</p>
            <p className="stage-chart-tooltip-metric">CO₂: <span className="stage-chart-tooltip-val-co2">{stageData[hoveredBar].co2}</span></p>
            <p className="stage-chart-tooltip-metric">Water: <span className="stage-chart-tooltip-val-water">{stageData[hoveredBar].water}</span></p>
          </div>
        )}
      </div>
    </div>
  );
}
