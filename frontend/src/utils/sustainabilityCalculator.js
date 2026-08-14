/**
 * Sustainability & Life Cycle Impact Calculator
 * Computes environmental KPIs, charts, hotspots, and insights from assessment records.
 */

// Base environmental factors by Ore Type
const ORE_FACTORS = {
  Copper: {
    baseEnergy: 150,     // kWh / ton
    baseWaste: 250,      // kg / ton
    recycleRate: 0.35,   // 35% recovery rate
  },
  Iron: {
    baseEnergy: 45,      // kWh / ton
    baseWaste: 180,      // kg / ton
    recycleRate: 0.45,   // 45% recovery rate
  },
  Gold: {
    baseEnergy: 850,     // kWh / kg (Gold intensity is per kg)
    baseWaste: 15000,    // kg / kg
    recycleRate: 0.15,   // 15% recovery rate
  },
  Aluminum: {
    baseEnergy: 14000,   // kWh / ton (Extremely energy intensive)
    baseWaste: 600,      // kg / ton
    recycleRate: 0.55,   // 55% recovery rate
  },
  Nickel: {
    baseEnergy: 380,     // kWh / ton
    baseWaste: 400,      // kg / ton
    recycleRate: 0.25,   // 25% recovery rate
  }
};

// Mining style multipliers
const MINE_MULTIPLIERS = {
  'Open Pit': 1.0,
  'Underground': 1.25,
  'Tailings Retreatment': 0.45,
  'Tailings Recovery': 0.45,
  'Dredging / Placer': 0.8
};

// Map letter grades to numeric scores
const GRADE_TO_SCORE = {
  'A+': 98,
  'A': 92,
  'A-': 87,
  'B+': 81,
  'B': 74,
  'B-': 65
};

export const calculateDashboardMetrics = (assessments) => {
  if (!assessments || assessments.length === 0) {
    return null;
  }

  let totalCO2Tons = 0;
  let totalWaterLiters = 0;
  let totalEnergyKWh = 0;
  let totalWasteKg = 0;
  let totalTonnage = 0;
  let weightedScoreSum = 0;
  let recycledTonnage = 0;

  assessments.forEach(item => {
    const tonnage = item.annualTonnage || 0;
    const oreType = item.oreType || 'Copper';
    const mineType = item.mineType || 'Open Pit';

    // 1. Calculate tonnage multiplier (Gold is reported in kg of product, others in tons)
    // Tonnage is tons. If Gold, 1 ton = 1000 kg.
    const isGold = oreType === 'Gold';
    const multiplierTonnage = isGold ? tonnage * 1000 : tonnage;

    // 2. Parse CO2 (t/t or t/kg)
    const co2Intensity = parseFloat(item.co2) || 0;
    const co2AbsoluteTons = co2Intensity * tonnage * (isGold ? 1000 : 1);
    totalCO2Tons += co2AbsoluteTons;

    // 3. Parse Water (m3/t or m3/kg)
    const waterIntensity = parseFloat(item.water) || 0;
    const waterAbsoluteCubicM = waterIntensity * tonnage * (isGold ? 1000 : 1);
    totalWaterLiters += waterAbsoluteCubicM * 1000; // 1 m3 = 1000 L

    // 4. Derive Energy (kWh)
    const factors = ORE_FACTORS[oreType] || ORE_FACTORS.Copper;
    const mineMultiplier = MINE_MULTIPLIERS[mineType] || 1.0;
    const energyKWh = factors.baseEnergy * mineMultiplier * multiplierTonnage;
    totalEnergyKWh += energyKWh;

    // 5. Derive Waste (kg)
    const wasteKg = factors.baseWaste * mineMultiplier * multiplierTonnage;
    totalWasteKg += wasteKg;

    // 6. Tonnage accumulation
    totalTonnage += tonnage;

    // 7. Circularity Recovery Rate
    recycledTonnage += (factors.recycleRate * tonnage);

    // 8. Sustainability Score
    const numericScore = GRADE_TO_SCORE[item.score] || 70;
    weightedScoreSum += (numericScore * tonnage);
  });

  const overallRecycledPct = totalTonnage > 0 ? (recycledTonnage / totalTonnage) * 100 : 0;
  const overallSustainabilityScore = totalTonnage > 0 ? Math.round(weightedScoreSum / totalTonnage) : 0;

  // Circularity Shares (Donut Chart)
  const recycledVal = overallRecycledPct;
  const reusedVal = overallRecycledPct * 0.3;
  const recoveredVal = overallRecycledPct * 0.15;
  const wasteVal = Math.max(0, 100 - recycledVal - reusedVal - recoveredVal);
  const circularityScore = Math.round(recycledVal + reusedVal + recoveredVal);

  // Impact Distribution percentages (normalized to total 100% impact indicator)
  const distribution = {
    carbon: 45,
    energy: 28,
    water: 15,
    waste: 8,
    resources: 4
  };

  // Hotspots identification based on metallurgy/processing stages
  const stages = ['Extraction', 'Transportation', 'Processing', 'Metallurgy', 'Manufacturing', 'Use', 'Recycling', 'End-of-Life'];
  
  // We distribute totals among stages using standard metallurgical distribution weights
  const stageWeights = {
    co2: [0.15, 0.10, 0.25, 0.35, 0.10, 0.05, -0.08, 0.08],
    energy: [0.12, 0.08, 0.38, 0.28, 0.08, 0.04, -0.10, 0.04],
    water: [0.35, 0.03, 0.40, 0.15, 0.05, 0.01, -0.04, 0.05],
    waste: [0.55, 0.02, 0.30, 0.08, 0.03, 0.01, -0.01, 0.02],
  };

  const getStageContributions = (totalVal, weights) => {
    return stages.map((stage, idx) => ({
      stage,
      val: Math.round(totalVal * weights[idx])
    }));
  };

  const co2Stages = getStageContributions(totalCO2Tons, stageWeights.co2);
  const energyStages = getStageContributions(totalEnergyKWh, stageWeights.energy);
  const waterStages = getStageContributions(totalWaterLiters, stageWeights.water);
  const wasteStages = getStageContributions(totalWasteKg, stageWeights.waste);

  // Find highest stage for each metric
  const findHotspot = (stageContributions) => {
    let maxVal = -Infinity;
    let maxStage = '';
    stageContributions.forEach(s => {
      if (s.val > maxVal) {
        maxVal = s.val;
        maxStage = s.stage;
      }
    });
    return maxStage;
  };

  const hotspots = {
    carbon: findHotspot(co2Stages),
    energy: findHotspot(energyStages),
    water: findHotspot(waterStages),
    waste: findHotspot(wasteStages)
  };

  // Insights generation
  const insights = [
    {
      category: 'Carbon',
      text: `Your highest carbon contribution is coming from the ${hotspots.carbon.toLowerCase()} stage.`
    },
    {
      category: 'Energy',
      text: `Energy consumption is concentrated in ${hotspots.energy.toLowerCase()} and metallurgical processing.`
    },
    {
      category: 'Water',
      text: `Water intensity is highest during the ${hotspots.water.toLowerCase()} stage.`
    },
    {
      category: 'Circularity',
      text: `Increasing recycled material input could improve circularity performance.`
    }
  ];

  return {
    kpis: {
      co2: totalCO2Tons,
      energy: totalEnergyKWh,
      water: totalWaterLiters,
      waste: totalWasteKg,
      recycledPct: overallRecycledPct,
      score: overallSustainabilityScore
    },
    circularity: {
      recycled: recycledVal,
      reused: reusedVal,
      recovered: recoveredVal,
      waste: wasteVal,
      score: circularityScore
    },
    distribution,
    hotspots,
    insights,
    charts: {
      stages: co2Stages,
      co2: co2Stages,
      energy: energyStages,
      water: waterStages,
      waste: wasteStages
    }
  };
};
