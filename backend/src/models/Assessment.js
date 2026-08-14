import mongoose from 'mongoose';

const assessmentSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User'
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  region: {
    type: String,
    required: true
  },
  mineType: {
    type: String,
    required: true
  },
  oreType: {
    type: String,
    required: true
  },
  annualTonnage: {
    type: Number,
    required: true
  },
  location: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  status: {
    type: String,
    default: 'Completed'
  },
  score: {
    type: String,
    default: 'B+'
  },
  co2: {
    type: String,
    required: true
  },
  water: {
    type: String,
    required: true
  },
  goal: {
    type: String,
    default: ''
  },
  intendedApplication: {
    type: String,
    default: 'Internal decision support'
  },
  functionalUnit: {
    value: { type: Number, default: 1 },
    unit: { type: String, default: 'tonne' },
    name: { type: String, default: '1 tonne refined metal' }
  },
  systemBoundary: {
    type: String,
    default: 'Cradle-to-Gate'
  },
  stages: {
    type: [String],
    default: ['Extraction', 'Transportation', 'Processing', 'Metallurgy']
  },
  inventory: [{
    flowType: { type: String },
    activity: { type: String },
    amount: { type: Number },
    unit: { type: String },
    stage: { type: String },
    geography: { type: String },
    datasetId: { type: String },
    datasetName: { type: String }
  }],
  lciDatabase: {
    name: { type: String, default: 'MineImpact Demo LCI' },
    version: { type: String, default: '1.0' }
  },
  lciaMethod: {
    type: String,
    default: 'IPCC GWP'
  },
  allocationSettings: {
    method: { type: String, default: 'None' },
    percent: { type: Number, default: 100 }
  },
  circularity: {
    recycledInput: { type: Number, default: 0 },
    recycledOutput: { type: Number, default: 0 },
    recyclingProcess: { type: String, default: '' },
    circularityScore: { type: Number, default: 0 }
  },
  lcaDetails: {
    type: mongoose.Schema.Types.Mixed
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Assessment = mongoose.model('Assessment', assessmentSchema);
export default Assessment;
