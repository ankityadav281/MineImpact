const CONVERSIONS = {
  mass: {
    g: 0.001,
    kg: 1.0,
    tonne: 1000.0,
    t: 1000.0
  },
  volume: {
    L: 0.001,
    l: 0.001,
    'm³': 1.0,
    m3: 1.0
  },
  energy: {
    Wh: 0.001,
    kWh: 1.0,
    kwh: 1.0,
    MJ: 0.2777777777777778, // 1 MJ = 1 / 3.6 kWh
    mj: 0.2777777777777778
  },
  transport: {
    tkm: 1.0
  }
};

const getUnitDimension = (unit) => {
  for (const [dimension, units] of Object.entries(CONVERSIONS)) {
    if (units.hasOwnProperty(unit)) {
      return dimension;
    }
  }
  return null;
};

export const convertUnit = (value, fromUnit, toUnit) => {
  const cleanFrom = fromUnit.trim();
  const cleanTo = toUnit.trim();

  if (cleanFrom === cleanTo) {
    return value;
  }

  const fromDim = getUnitDimension(cleanFrom);
  const toDim = getUnitDimension(cleanTo);

  if (!fromDim || !toDim) {
    throw new Error(`Unknown or unsupported unit: from '${cleanFrom}' or to '${cleanTo}'`);
  }

  if (fromDim !== toDim) {
    throw new Error(`Incompatible units conversion attempt from '${cleanFrom}' (${fromDim}) to '${cleanTo}' (${toDim})`);
  }

  const valInBase = value * CONVERSIONS[fromDim][cleanFrom];
  return valInBase / CONVERSIONS[toDim][cleanTo];
};

export const getCompatibleUnits = (unit) => {
  const dim = getUnitDimension(unit);
  if (!dim) return [];
  return Object.keys(CONVERSIONS[dim]);
};
