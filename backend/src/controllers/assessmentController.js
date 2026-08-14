import Assessment from '../models/Assessment.js';

// Helper to determine location based on region
const getLocationByRegion = (region) => {
  const mapping = {
    'South America': 'El Teniente, CL',
    'North America': 'Morenci, US',
    'Australia & Pacific': 'Pilbara, AU',
    'Africa': 'Kibali, CD',
    'Europe': 'Kiruna, SE',
    'Asia': 'Grasberg, ID'
  };
  return mapping[region] || 'Global Operations';
};

// @desc    Get user assessments
// @route   GET /api/assessments
// @access  Private
export const getUserAssessments = async (req, res) => {
  try {
    const assessments = await Assessment.find({ user: req.user._id }).sort({ createdAt: -1 });
    return res.json(assessments);
  } catch (error) {
    console.error('Error fetching assessments:', error);
    return res.status(500).json({ message: 'Server error fetching assessments.' });
  }
};

// @desc    Create a new assessment
// @route   POST /api/assessments
// @access  Private
export const createAssessment = async (req, res) => {
  const { name, region, mineType, oreType, annualTonnage } = req.body;

  // Adapt key names if frontend passes them differently
  const assessmentName = name || req.body.assessmentName;

  if (!assessmentName || !region || !mineType || !oreType || !annualTonnage) {
    return res.status(400).json({ message: 'All parameters (name/assessmentName, region, mineType, oreType, annualTonnage) are required.' });
  }

  try {
    // 1. Determine base metrics based on ore type
    let baseCO2 = 2.1; // t/t
    let baseWater = 12.4; // m3/t
    let unit = 't';

    if (oreType === 'Iron') {
      baseCO2 = 0.45;
      baseWater = 2.1;
      unit = 't';
    } else if (oreType === 'Gold') {
      baseCO2 = 14.8;
      baseWater = 88.5;
      unit = 'kg';
    } else if (oreType === 'Zinc') {
      baseCO2 = 1.8;
      baseWater = 18.1;
      unit = 't';
    } else if (oreType === 'Nickel') {
      baseCO2 = 6.2;
      baseWater = 40.0;
      unit = 't';
    } else if (oreType === 'Aluminum') {
      baseCO2 = 8.5;
      baseWater = 25.0;
      unit = 't';
    }

    // 2. Adjust metrics based on mining style (realism multiplier)
    let multiplier = 1.0;
    if (mineType === 'Underground') {
      multiplier = 1.25; // Ventilation and hoisting are intensive
    } else if (mineType === 'Tailings Retreatment' || mineType === 'Tailings Recovery') {
      multiplier = 0.45; // Already excavated, lower carbon footprint
    } else if (mineType === 'Dredging / Placer') {
      multiplier = 0.8;
    }

    // 3. Compute final scores and metrics with slight random variation
    const variation = 0.95 + Math.random() * 0.1; // +/- 5%
    const finalCO2Val = (baseCO2 * multiplier * variation).toFixed(2);
    const finalWaterVal = (baseWater * multiplier * variation).toFixed(1);

    const co2 = `${finalCO2Val} ${oreType === 'Gold' ? 't/kg' : 't/t'}`;
    const water = `${finalWaterVal} ${oreType === 'Gold' ? 'm³/kg' : 'm³/t'}`;

    // Grade score mapping
    let score = 'B+';
    const totalImpactFactor = multiplier * variation;
    if (totalImpactFactor < 0.5) score = 'A+';
    else if (totalImpactFactor < 0.75) score = 'A';
    else if (totalImpactFactor < 1.0) score = 'A-';
    else if (totalImpactFactor < 1.15) score = 'B+';
    else if (totalImpactFactor < 1.3) score = 'B';
    else score = 'B-';

    const location = getLocationByRegion(region);

    // Get today's date formatted as YYYY-MM-DD
    const date = new Date().toISOString().split('T')[0];

    const assessment = await Assessment.create({
      user: req.user._id,
      name: assessmentName,
      region,
      mineType,
      oreType,
      annualTonnage: Number(annualTonnage),
      location,
      date,
      status: 'Completed',
      score,
      co2,
      water
    });

    return res.status(201).json(assessment);
  } catch (error) {
    console.error('Error creating assessment:', error);
    return res.status(500).json({ message: 'Server error creating assessment.' });
  }
};

// @desc    Delete an assessment
// @route   DELETE /api/assessments/:id
// @access  Private
export const deleteAssessment = async (req, res) => {
  try {
    const assessment = await Assessment.findById(req.params.id);

    if (!assessment) {
      return res.status(404).json({ message: 'Assessment not found.' });
    }

    // Verify owner
    if (assessment.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'Not authorized to delete this assessment.' });
    }

    await assessment.deleteOne();
    return res.json({ message: 'Assessment removed successfully.' });
  } catch (error) {
    console.error('Error deleting assessment:', error);
    return res.status(500).json({ message: 'Server error deleting assessment.' });
  }
};
