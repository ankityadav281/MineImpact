import LCIDatabaseProvider from './LCIDatabaseProvider.js';

const DEMO_PROCESSES = [
  {
    id: 'demo-diesel-combustion',
    dataset_name: 'Diesel, combustion',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'L',
    category: 'Fuel',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 2.68, compartment: 'air' },
      { name: 'CH4 to air', amount: 0.0001, compartment: 'air' },
      { name: 'N2O to air', amount: 0.00008, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.002, compartment: 'air' },
      { name: 'NOx to air', amount: 0.015, compartment: 'air' }
    ]
  },
  {
    id: 'demo-diesel-low-sulfur',
    dataset_name: 'Diesel, low-sulfur',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kg',
    category: 'Fuel',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 3.15, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.0002, compartment: 'air' },
      { name: 'NOx to air', amount: 0.012, compartment: 'air' }
    ]
  },
  {
    id: 'demo-diesel-market',
    dataset_name: 'Diesel, market',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'kg',
    category: 'Fuel',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 3.18, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.001, compartment: 'air' },
      { name: 'NOx to air', amount: 0.014, compartment: 'air' }
    ]
  },
  {
    id: 'demo-electricity-mix-in',
    dataset_name: 'Electricity, mix',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kWh',
    category: 'Electricity',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.82, compartment: 'air' },
      { name: 'CH4 to air', amount: 0.001, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.005, compartment: 'air' },
      { name: 'NOx to air', amount: 0.003, compartment: 'air' }
    ]
  },
  {
    id: 'demo-electricity-mix-glo',
    dataset_name: 'Electricity, mix',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'kWh',
    category: 'Electricity',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.45, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.0015, compartment: 'air' },
      { name: 'NOx to air', amount: 0.001, compartment: 'air' }
    ]
  },
  {
    id: 'demo-electricity-mix-us',
    dataset_name: 'Electricity, mix',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'US',
    reference_unit: 'kWh',
    category: 'Electricity',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.38, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.0012, compartment: 'air' },
      { name: 'NOx to air', amount: 0.0008, compartment: 'air' }
    ]
  },
  {
    id: 'demo-natural-gas',
    dataset_name: 'Natural gas, combustion',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'm3',
    category: 'Fuel',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 2.0, compartment: 'air' },
      { name: 'CH4 to air', amount: 0.002, compartment: 'air' },
      { name: 'NOx to air', amount: 0.0015, compartment: 'air' }
    ]
  },
  {
    id: 'demo-water-supply',
    dataset_name: 'Water supply, processing',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'm3',
    category: 'Water',
    source_type: 'DEMO',
    flow_data: [
      { name: 'Water consumption', amount: 1.0, compartment: 'water' },
      { name: 'CO2 to air', amount: 0.05, compartment: 'air' }
    ]
  },
  {
    id: 'demo-water-consumption',
    dataset_name: 'Water consumption',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'L',
    category: 'Water',
    source_type: 'DEMO',
    flow_data: [
      { name: 'Water consumption', amount: 0.001, compartment: 'water' }
    ]
  },
  {
    id: 'demo-transport-truck',
    dataset_name: 'Transport, truck',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'tkm',
    category: 'Transport',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.12, compartment: 'air' },
      { name: 'NOx to air', amount: 0.0005, compartment: 'air' },
      { name: 'Particulate matter', amount: 0.00003, compartment: 'air' }
    ]
  },
  {
    id: 'demo-transport-rail',
    dataset_name: 'Transport, rail',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'tkm',
    category: 'Transport',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.03, compartment: 'air' },
      { name: 'NOx to air', amount: 0.0001, compartment: 'air' }
    ]
  },
  {
    id: 'demo-transport-ship',
    dataset_name: 'Transport, ship',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'tkm',
    category: 'Transport',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.015, compartment: 'air' },
      { name: 'SO2 to air', amount: 0.0004, compartment: 'air' }
    ]
  },
  {
    id: 'demo-iron-ore',
    dataset_name: 'Iron ore, run of mine',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kg',
    category: 'Material',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.08, compartment: 'air' },
      { name: 'Iron ore resource', amount: 1.0, compartment: 'resource' }
    ]
  },
  {
    id: 'demo-copper-ore',
    dataset_name: 'Copper ore, run of mine',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kg',
    category: 'Material',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.45, compartment: 'air' },
      { name: 'Copper ore resource', amount: 1.0, compartment: 'resource' }
    ]
  },
  {
    id: 'demo-aluminium-production',
    dataset_name: 'Aluminium production, primary',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'kg',
    category: 'Material',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 8.5, compartment: 'air' },
      { name: 'Water consumption', amount: 0.025, compartment: 'water' },
      { name: 'Fossil fuel resource', amount: 60.0, compartment: 'resource' }
    ]
  },
  {
    id: 'demo-steel-production',
    dataset_name: 'Steel production, primary',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'GLO',
    reference_unit: 'kg',
    category: 'Material',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 1.8, compartment: 'air' },
      { name: 'Water consumption', amount: 0.005, compartment: 'water' },
      { name: 'Fossil fuel resource', amount: 20.0, compartment: 'resource' }
    ]
  },
  {
    id: 'demo-waste-landfill',
    dataset_name: 'Landfill, industrial waste',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kg',
    category: 'Waste',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: 0.25, compartment: 'air' },
      { name: 'CH4 to air', amount: 0.02, compartment: 'air' }
    ]
  },
  {
    id: 'demo-waste-recycling',
    dataset_name: 'Recycling process, metals',
    provider: 'MineImpact',
    database_name: 'MineImpact Demo LCI',
    database_version: '1.0',
    geography: 'IN',
    reference_unit: 'kg',
    category: 'Waste',
    source_type: 'DEMO',
    flow_data: [
      { name: 'CO2 to air', amount: -0.8, compartment: 'air' },
      { name: 'Fossil fuel resource', amount: -12.0, compartment: 'resource' }
    ]
  }
];

export default class DemoProvider extends LCIDatabaseProvider {
  constructor() {
    super('MineImpact Demo LCI Database', '1.0');
  }

  async searchProcesses(query) {
    if (!query) return DEMO_PROCESSES;
    const lowerQuery = query.toLowerCase();
    return DEMO_PROCESSES.filter(p => 
      p.dataset_name.toLowerCase().includes(lowerQuery) || 
      p.category.toLowerCase().includes(lowerQuery)
    );
  }

  async getProcess(id) {
    const process = DEMO_PROCESSES.find(p => p.id === id);
    if (!process) {
      throw new Error(`Demo LCI dataset not found for ID: ${id}`);
    }
    return process;
  }
}
