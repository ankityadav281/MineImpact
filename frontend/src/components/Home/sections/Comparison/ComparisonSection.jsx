import { useState } from 'react';
import ComparisonControls from './ComparisonControls';
import ComparisonResultPanel from './ComparisonResultPanel';
import './ComparisonSection.css';

export default function ComparisonSection({ onStartAssessment }) {
  // Scenario B Interactive Parameters
  const [powerSource, setPowerSource] = useState('grid'); // 'grid' (coal/gas) or 'green' (hydro/solar)
  const [scrapBlend, setScrapBlend] = useState(15); // 0% to 50% recycling steel scrap blend
  const [waterRecycle, setWaterRecycle] = useState(false); // true/false for closed loop

  // Scenario A (Fixed Baseline - Standard Metallurgy)
  const scenarioA = {
    name: 'Scenario A: Baseline Operations',
    desc: 'Standard pyrometallurgical smelt using conventional grid energy and open water circuit.',
    co2: 1248, // kg
    energy: 4820, // kWh
    water: 12450, // Liters
    waste: 860, // kg
    resources: 100, // index %
    score: 65,
  };

  // Calculate Scenario B based on active parameters
  const getScenarioB = () => {
    let co2 = 1248;
    let energy = 4820;
    let water = 12450;
    let waste = 860;
    let resources = 100;

    // Power Source effects
    if (powerSource === 'green') {
      co2 -= 450; // Green energy saves carbon
      energy += 100; // Recirculation/pumping slightly increases electrical needs
    }

    // Scrap Blend effects (e.g. saves energy, carbon, and resources but creates scrap waste sorting rock)
    const blendFactor = scrapBlend / 100;
    co2 -= blendFactor * 600;
    energy -= blendFactor * 2200;
    resources -= blendFactor * 90;
    waste -= blendFactor * 200;

    // Water Recycling effects
    if (waterRecycle) {
      water = water * 0.15; // 85% reduction in intake
      energy += 150; // pumping energy
      waste += 40; // filtration cake solids
    }

    // Overall Score Calculation (higher is better)
    const co2Savings = ((scenarioA.co2 - co2) / scenarioA.co2) * 100;
    const energySavings = ((scenarioA.energy - energy) / scenarioA.energy) * 100;
    const waterSavings = ((scenarioA.water - water) / scenarioA.water) * 100;
    const resourceSavings = ((scenarioA.resources - resources) / scenarioA.resources) * 100;

    const avgSavings = (co2Savings + energySavings + waterSavings + resourceSavings) / 4;
    const score = Math.min(Math.round(scenarioA.score + avgSavings), 98);

    return {
      name: 'Scenario B: Optimized Lifecycle',
      co2: Math.max(Math.round(co2), 120),
      energy: Math.max(Math.round(energy), 900),
      water: Math.max(Math.round(water), 500),
      waste: Math.max(Math.round(waste), 200),
      resources: Math.max(Math.round(resources), 10),
      score: score
    };
  };

  const scenarioB = getScenarioB();

  return (
    <section id="comparisons" className="comparison-main">
      <div className="container">
        
        {/* Section Header */}
        <div className="section-header">
          <div className="section-tag">
            Decision Intelligence
          </div>
          <h2 className="section-title">Compare Processes. Find Better Solutions.</h2>
          <p className="section-desc">
            MineImpact enables users to compare different materials, processes, technologies, or lifecycle scenarios to understand which option produces lower environmental impact.
          </p>
        </div>

        {/* Dashboard Split Panel */}
        <div className="glass-panel comparison-panel">
          {/* Left Column: Parameter controls */}
          <ComparisonControls
            powerSource={powerSource}
            setPowerSource={setPowerSource}
            scrapBlend={scrapBlend}
            setScrapBlend={setScrapBlend}
            waterRecycle={waterRecycle}
            setWaterRecycle={setWaterRecycle}
          />

          {/* Right Column: Comparative Outputs */}
          <ComparisonResultPanel
            scenarioA={scenarioA}
            scenarioB={scenarioB}
            onStartAssessment={onStartAssessment}
          />
        </div>

      </div>
    </section>
  );
}
