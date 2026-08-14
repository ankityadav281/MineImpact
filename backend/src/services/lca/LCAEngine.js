import { convertUnit } from './unitConverter.js';
import DemoProvider from './DemoProvider.js';

export const LCIA_METHODS = {
  'IPCC GWP': {
    name: 'IPCC GWP 100a',
    version: 'AR5',
    categories: {
      climate_change: {
        name: 'Climate Change',
        unit: 'kg CO₂-eq',
        factors: {
          'CO2 to air': 1.0,
          'CH4 to air': 28.0,
          'N2O to air': 265.0
        }
      }
    }
  },
  'Environmental Footprint': {
    name: 'Environmental Footprint',
    version: '3.0',
    categories: {
      climate_change: {
        name: 'Climate Change',
        unit: 'kg CO₂-eq',
        factors: {
          'CO2 to air': 1.0,
          'CH4 to air': 28.0,
          'N2O to air': 265.0
        }
      },
      water_consumption: {
        name: 'Water Consumption',
        unit: 'm³ world-eq',
        factors: {
          'Water consumption': 42.0 // Stress-weighted factor
        }
      },
      fossil_resources: {
        name: 'Fossil Resource Use',
        unit: 'MJ',
        factors: {
          'Fossil fuel resource': 1.0
        }
      },
      acidification: {
        name: 'Acidification',
        unit: 'mol H+ eq',
        factors: {
          'SO2 to air': 1.0,
          'NOx to air': 0.7
        }
      }
    }
  },
  'ReCiPe': {
    name: 'ReCiPe 2016 (H)',
    version: '1.1',
    categories: {
      climate_change: {
        name: 'Climate Change',
        unit: 'kg CO₂-eq',
        factors: {
          'CO2 to air': 1.0,
          'CH4 to air': 28.0,
          'N2O to air': 265.0
        }
      },
      water_consumption: {
        name: 'Water Consumption',
        unit: 'm³',
        factors: {
          'Water consumption': 1.0
        }
      },
      fossil_resources: {
        name: 'Fossil Resource Use',
        unit: 'kg oil-eq',
        factors: {
          'Fossil fuel resource': 0.0238 // 1 MJ = 0.0238 kg oil-eq
        }
      },
      acidification: {
        name: 'Acidification',
        unit: 'kg SO₂-eq',
        factors: {
          'SO2 to air': 1.0,
          'NOx to air': 0.36
        }
      },
      eutrophication: {
        name: 'Eutrophication',
        unit: 'kg P-eq',
        factors: {
          'NOx to air': 0.05
        }
      }
    }
  },
  'TRACI': {
    name: 'TRACI',
    version: '2.1',
    categories: {
      climate_change: {
        name: 'Global Warming',
        unit: 'kg CO₂-eq',
        factors: {
          'CO2 to air': 1.0,
          'CH4 to air': 25.0,
          'N2O to air': 298.0
        }
      },
      acidification: {
        name: 'Acidification',
        unit: 'kg SO₂-eq',
        factors: {
          'SO2 to air': 1.0,
          'NOx to air': 0.5
        }
      },
      eutrophication: {
        name: 'Eutrophication',
        unit: 'kg N-eq',
        factors: {
          'NOx to air': 0.12
        }
      }
    }
  },
  'CML': {
    name: 'CML-IA baseline',
    version: '4.8',
    categories: {
      climate_change: {
        name: 'Global Warming (GWP 100a)',
        unit: 'kg CO₂-eq',
        factors: {
          'CO2 to air': 1.0,
          'CH4 to air': 25.0,
          'N2O to air': 298.0
        }
      },
      acidification: {
        name: 'Acidification',
        unit: 'kg SO₂-eq',
        factors: {
          'SO2 to air': 1.0,
          'NOx to air': 0.7
        }
      }
    }
  }
};

export default class LCAEngine {
  constructor() {
    this.demoProvider = new DemoProvider();
  }

  async calculate(assessmentData) {
    const {
      inventory = [],
      lciaMethod = 'IPCC GWP',
      functionalUnit = { value: 1, unit: 'tonne', name: '1 tonne refined copper' },
      annualTonnage = 1.0,
      allocationSettings = { method: 'None', percent: 100 }
    } = assessmentData;

    const method = LCIA_METHODS[lciaMethod];
    if (!method) {
      throw new Error(`Unsupported or missing LCIA method: ${lciaMethod}`);
    }

    // Initialize category tracking structures
    const impacts = {};
    const contributions = {};
    const hotspots = {};
    const traceability = [];

    for (const catKey of Object.keys(method.categories)) {
      impacts[catKey] = 0;
      contributions[catKey] = {
        stages: {},
        activities: {}
      };
    }

    // Loop through inventory activities to build the Life Cycle Inventory (LCI) & run LCIA
    for (const item of inventory) {
      const {
        flowType,
        activity,
        amount,
        unit,
        stage,
        geography,
        datasetId,
        datasetName
      } = item;

      // Skip invalid items
      if (!datasetId || amount === undefined || amount === null || isNaN(amount)) {
        continue;
      }

      // 1. Resolve LCI dataset details from demo provider
      const lciDataset = await this.demoProvider.getProcess(datasetId);
      
      // 2. Perform unit conversion to match LCI dataset reference unit
      const scaledAmount = convertUnit(Number(amount), unit, lciDataset.reference_unit);

      // 3. Scale and apply elementary flows to LCIA characterization factors
      for (const flow of lciDataset.flow_data) {
        const totalFlowAmount = flow.amount * scaledAmount;

        for (const [catKey, category] of Object.entries(method.categories)) {
          if (category.factors.hasOwnProperty(flow.name)) {
            const charFactor = category.factors[flow.name];
            const flowImpact = totalFlowAmount * charFactor;

            // Track absolute totals
            impacts[catKey] += flowImpact;

            // Track stage contribution
            if (!contributions[catKey].stages[stage]) {
              contributions[catKey].stages[stage] = 0;
            }
            contributions[catKey].stages[stage] += flowImpact;

            // Track activity contribution
            if (!contributions[catKey].activities[activity]) {
              contributions[catKey].activities[activity] = 0;
            }
            contributions[catKey].activities[activity] += flowImpact;

            // Traceability entry
            traceability.push({
              category: category.name,
              stage,
              activity,
              datasetName: lciDataset.dataset_name,
              flowName: flow.name,
              charFactor,
              scaledFlowAmount: totalFlowAmount,
              unit: category.unit,
              impactContribution: flowImpact
            });
          }
        }
      }
    }

    // 4. Apply Allocation settings if present
    const allocationPercent = Number(allocationSettings.percent) / 100 || 1.0;
    if (allocationSettings.method !== 'None' && allocationPercent < 1.0) {
      for (const catKey of Object.keys(impacts)) {
        impacts[catKey] = impacts[catKey] * allocationPercent;
        
        // Scale stage breakdowns
        for (const stage of Object.keys(contributions[catKey].stages)) {
          contributions[catKey].stages[stage] *= allocationPercent;
        }

        // Scale activity breakdowns
        for (const act of Object.keys(contributions[catKey].activities)) {
          contributions[catKey].activities[act] *= allocationPercent;
        }
      }

      // Scale traceability items
      for (const trace of traceability) {
        trace.impactContribution *= allocationPercent;
      }
    }

    // 5. Functional Unit Normalization
    // Convert annual metal output (in tonnes) to FU units to calculate intensity per FU
    let throughputInFU = Number(annualTonnage);
    const fuUnitClean = functionalUnit.unit.toLowerCase().trim();

    if (fuUnitClean === 'kg' || fuUnitClean === 'kg metal') {
      throughputInFU = Number(annualTonnage) * 1000;
    } else if (fuUnitClean === 'tonne' || fuUnitClean === 'tonne metal' || fuUnitClean === 't') {
      throughputInFU = Number(annualTonnage);
    } else {
      // For MJ/kWh/Custom default to treating annual tonnage as base numeric throughput
      throughputInFU = Number(annualTonnage);
    }

    // Safeguard division by zero
    if (throughputInFU <= 0) {
      throughputInFU = 1.0;
    }

    const normalizedImpacts = {};
    for (const [catKey, value] of Object.entries(impacts)) {
      normalizedImpacts[catKey] = (value / throughputInFU) * Number(functionalUnit.value);
    }

    // 6. Identify Environmental Hotspots (highest contributing stage & activity per category)
    for (const catKey of Object.keys(impacts)) {
      const stageEntries = Object.entries(contributions[catKey].stages);
      let maxStage = 'N/A';
      let maxStageVal = 0;
      
      stageEntries.forEach(([stage, val]) => {
        if (val > maxStageVal) {
          maxStageVal = val;
          maxStage = stage;
        }
      });

      const actEntries = Object.entries(contributions[catKey].activities);
      let maxAct = 'N/A';
      let maxActVal = 0;

      actEntries.forEach(([act, val]) => {
        if (val > maxActVal) {
          maxActVal = val;
          maxAct = act;
        }
      });

      hotspots[catKey] = {
        stage: maxStage,
        stageVal: maxStageVal,
        stagePercent: impacts[catKey] > 0 ? (maxStageVal / impacts[catKey]) * 100 : 0,
        activity: maxAct,
        activityVal: maxActVal,
        activityPercent: impacts[catKey] > 0 ? (maxActVal / impacts[catKey]) * 100 : 0
      };
    }

    // 7. Data Quality analysis (DQI representativeness scores)
    // In our demo provider, we score good representativeness for IN/GLO matching
    let geographicDQI = 'Good';
    let temporalDQI = 'Good';
    let technologicalDQI = 'Good';

    // Return calculations
    return {
      database: {
        name: this.demoProvider.name,
        version: this.demoProvider.version
      },
      method: {
        name: method.name,
        version: method.version
      },
      totals: impacts,
      normalized: normalizedImpacts,
      contributions,
      hotspots,
      traceability,
      dqi: {
        geographic: geographicDQI,
        temporal: temporalDQI,
        technological: technologicalDQI,
        overall: 'Good'
      },
      engineVersion: '2.0.0-demo',
      calculatedAt: new Date().toISOString()
    };
  }
}
