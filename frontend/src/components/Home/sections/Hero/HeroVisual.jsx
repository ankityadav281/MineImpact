import { useState } from 'react';
import { Leaf, Truck, Hammer, Cpu, Settings, RefreshCw } from 'lucide-react';
import './HeroVisual.css';

export default function HeroVisual() {
  const [activeStage, setActiveStage] = useState(null);

  const stages = [
    {
      id: 'extraction',
      name: 'Extraction',
      label: 'Raw Material Extraction',
      angle: 0,
      icon: <Leaf size={16} />,
      metrics: { co2: 'High Impact', energy: '450 MJ/t', water: '1,200 L/t', waste: 'Overburden' },
      color: '#34d399',
    },
    {
      id: 'transport',
      name: 'Transportation',
      label: 'Logistics & Distribution',
      angle: 60,
      icon: <Truck size={16} />,
      metrics: { co2: 'Moderate', energy: '180 MJ/t', water: 'Negligible', waste: 'Emissions' },
      color: '#059669',
    },
    {
      id: 'processing',
      name: 'Processing',
      label: 'Beneficiation & Refining',
      angle: 120,
      icon: <Cpu size={16} />,
      metrics: { co2: 'Very High', energy: '1,200 MJ/t', water: '3,500 L/t', waste: 'Tailings' },
      color: '#10b981',
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      label: 'Alloys & Fabrication',
      angle: 180,
      icon: <Hammer size={16} />,
      metrics: { co2: 'High', energy: '800 MJ/t', water: '400 L/t', waste: 'Slag / Scrap' },
      color: '#6ee7b7',
    },
    {
      id: 'use',
      name: 'Usage Phase',
      label: 'Product Operations',
      angle: 240,
      icon: <Settings size={16} />,
      metrics: { co2: 'Low-to-High', energy: 'Variable', water: 'Low', waste: 'Maintenance' },
      color: '#047857',
    },
    {
      id: 'recycling',
      name: 'Recycling / EOL',
      label: 'Circular Recovery',
      angle: 300,
      icon: <RefreshCw size={16} />,
      metrics: { co2: 'Low (Offset)', energy: '-350 MJ/t', water: '150 L/t', waste: 'Secondary recovery' },
      color: '#a7f3d0',
    },
  ];

  // Helper metrics orbiting around the diagram
  const environmentalIndicators = [
    { name: 'CO₂ Emissions', position: { top: '-10px', left: '-10px' } },
    { name: 'Energy Requirements', position: { top: '-10px', right: '-10px' } },
    { name: 'Water Footprint', position: { bottom: '-10px', left: '-10px' } },
    { name: 'Waste & Tailings', position: { bottom: '-10px', right: '-10px' } },
  ];

  // Helper function to position stage labels radially outward without overlap
  const getRadialLabelStyle = (angle) => {
    if (angle === 0) {
      // Right (Extraction)
      return { left: '115%', top: '50%', transform: 'translateY(-50%)' };
    } else if (angle === 60) {
      // Bottom-Right (Transportation)
      return { top: '115%', left: '50%', transform: 'translateX(-50%)' };
    } else if (angle === 120) {
      // Bottom-Left (Processing)
      return { top: '115%', left: '50%', transform: 'translateX(-50%)' };
    } else if (angle === 180) {
      // Left (Manufacturing)
      return { right: '115%', top: '50%', transform: 'translateY(-50%)' };
    } else if (angle === 240) {
      // Top-Left (Usage Phase)
      return { bottom: '115%', left: '50%', transform: 'translateX(-50%)' };
    } else if (angle === 300) {
      // Top-Right (Recycling / EOL)
      return { bottom: '115%', left: '50%', transform: 'translateX(-50%)' };
    }
    return { top: '115%', left: '50%', transform: 'translateX(-50%)' };
  };

  return (
    <div className="herovisual-container">
      
      {/* Floating indicators around the circle */}
      {environmentalIndicators.map((ind, idx) => (
        <div
          key={idx}
          className="glass-panel herovisual-indicator"
          style={ind.position}
        >
          <span className="herovisual-indicator-dot"></span>
          {ind.name}
        </div>
      ))}

      {/* Main Circle SVG Area */}
      <div className="herovisual-svg-area">
        {/* Background Rings */}
        <div className="animate-pulse-ring herovisual-bg-ring-1" />
        <div className="animate-rotate herovisual-bg-ring-2" />

        {/* Center Node */}
        <div className="glass-panel-dark herovisual-center-node">
          <span className="herovisual-center-title">
            Mine<span>Impact</span>
          </span>
          <span className="herovisual-center-subtitle">
            Lifecycle Impact Assessment
          </span>
        </div>

        {/* Stages orbiting around */}
        {stages.map((stage) => {
          // Calculate polar coordinates for position
          const radius = 140; // radius in pixels
          const radians = (stage.angle * Math.PI) / 180;
          const x = Math.cos(radians) * radius;
          const y = Math.sin(radians) * radius;

          const isHovered = activeStage === stage.id;

          return (
            <div
              key={stage.id}
              onMouseEnter={() => setActiveStage(stage.id)}
              onMouseLeave={() => setActiveStage(null)}
              className="herovisual-stage-node"
              style={{
                transform: `translate(${x}px, ${y}px)`
              }}
            >
              <div
                className={`herovisual-stage-bubble ${isHovered ? 'active' : 'inactive'}`}
                style={{
                  borderWidth: '2px',
                  borderStyle: 'solid',
                  borderColor: isHovered ? '#ffffff' : stage.color,
                  boxShadow: isHovered ? `0 0 20px ${stage.color}` : 'var(--shadow-md)',
                  color: isHovered ? '#ffffff' : stage.color
                }}
              >
                {stage.icon}
              </div>

              {/* Stage label text with radial offset */}
              <div
                className={`herovisual-stage-label ${isHovered ? 'active' : 'inactive'}`}
                style={getRadialLabelStyle(stage.angle)}
              >
                {stage.name}
              </div>

              {/* Orbiting mini tooltips with values on hover */}
              {isHovered && (
                <div
                  className="glass-panel herovisual-tooltip"
                  style={{
                    border: `1.5px solid ${stage.color}`,
                    left: x > 0 ? '-140px' : '40px'
                  }}
                >
                  <h4 className="herovisual-tooltip-title">
                    {stage.label}
                  </h4>
                  <div className="herovisual-tooltip-grid">
                    <span className="herovisual-tooltip-label">CO₂e:</span>
                    <span className="herovisual-tooltip-val">{stage.metrics.co2}</span>
                    <span className="herovisual-tooltip-label">Energy:</span>
                    <span className="herovisual-tooltip-val">{stage.metrics.energy}</span>
                    <span className="herovisual-tooltip-label">Water:</span>
                    <span className="herovisual-tooltip-val">{stage.metrics.water}</span>
                    <span className="herovisual-tooltip-label">Waste:</span>
                    <span className="herovisual-tooltip-val highlight">{stage.metrics.waste}</span>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
