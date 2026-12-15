/**
 * Speed Conversion Engine
 *
 * Reusable, mathematically exact conversion module
 * for speed units: km/h, mph, knots, m/s
 */

export type ConversionUnit = 'kmh' | 'mph' | 'knots' | 'ms';

interface Fraction {
  numerator: number;
  denominator: number;
}

export interface UnitInfo {
  id: ConversionUnit;
  label: string;
  shortName: string;
  fullName: string;
  aliases: string[];
  description: string;
  /** Exact decimal factor to convert TO m/s (base unit) */
  toBase: number;
  /** Exact rational fraction to convert TO m/s (base unit) without intermediate rounding */
  toBaseFraction: Fraction;
}

export const UNITS: Record<ConversionUnit, UnitInfo> = {
  kmh: {
    id: 'kmh',
    label: 'km/h',
    shortName: 'km/h (kph)',
    fullName: 'Kilometers per Hour',
    aliases: ['km/h', 'kmh', 'kph'],
    description:
      'The standard metric speed unit used worldwide for road speed limits, vehicle dashboards, and weather forecasts. Also written as kph or kmh.',
    toBase: 1000 / 3600,
    toBaseFraction: { numerator: 5, denominator: 18 },
  },
  mph: {
    id: 'mph',
    label: 'mph',
    shortName: 'mph',
    fullName: 'Miles per Hour',
    aliases: ['mph', 'mi/h'],
    description:
      'The imperial and US customary speed unit used for road speed limits and vehicle speedometers in the United States, United Kingdom, and several territories.',
    toBase: 0.44704,
    toBaseFraction: { numerator: 1397, denominator: 3125 },
  },
  knots: {
    id: 'knots',
    label: 'knots',
    shortName: 'knots',
    fullName: 'Knots',
    aliases: ['knots', 'kt', 'kn'],
    description:
      'One international nautical mile per hour (exactly 1.852 km/h). The universal speed unit in maritime navigation, aviation, and meteorology.',
    toBase: 1852 / 3600,
    toBaseFraction: { numerator: 463, denominator: 900 },
  },
  ms: {
    id: 'ms',
    label: 'm/s',
    shortName: 'm/s',
    fullName: 'Meters per Second',
    aliases: ['m/s', 'mps'],
    description:
      'The International System (SI) derived unit of speed, measuring meters traveled per second. Widely used in physics, engineering, and ballistics.',
    toBase: 1,
    toBaseFraction: { numerator: 1, denominator: 1 },
  },
};

export interface ParsedSpeedInput {
  valid: boolean;
  value: number | null;
  isEmpty: boolean;
  error?: string;
}

const NUMERIC_PATTERN = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;

/**
 * Strictly parse and validate user speed input.
 * Rejects empty input, non-numeric strings, NaN/Infinity, and negative values.
 */
export function parseSpeedInput(raw: string): ParsedSpeedInput {
  const trimmed = raw.trim();
  if (trimmed === '') {
    return { valid: false, value: null, isEmpty: true };
  }

  if (!NUMERIC_PATTERN.test(trimmed)) {
    return {
      valid: false,
      value: null,
      isEmpty: false,
      error: 'Please enter a valid number (for example: 32, 100, or 12.5).',
    };
  }

  const parsed = Number(trimmed);
  if (!Number.isFinite(parsed)) {
    return {
      valid: false,
      value: null,
      isEmpty: false,
      error: 'The number entered is outside the supported calculation range.',
    };
  }

  if (parsed < 0) {
    return {
      valid: false,
      value: null,
      isEmpty: false,
      error: 'Speed cannot be negative. Enter 0 or a positive value.',
    };
  }

  return {
    valid: true,
    value: parsed === 0 ? 0 : parsed,
    isEmpty: false,
  };
}

/**
 * Convert a speed value from one unit to another using exact rational definitions.
 */
export function convert(value: number, from: ConversionUnit, to: ConversionUnit): number {
  if (!Number.isFinite(value)) return NaN;
  if (value === 0) return 0;
  if (from === to) return value;

  const fromFrac = UNITS[from].toBaseFraction;
  const toFrac = UNITS[to].toBaseFraction;
  const raw =
    (value * fromFrac.numerator * toFrac.denominator) /
    (fromFrac.denominator * toFrac.numerator);

  if (!Number.isFinite(raw)) return NaN;
  if (raw === 0) return 0;

  return Number.parseFloat(raw.toPrecision(12));
}

/**
 * Get a formatted conversion result with consistent rounding and no trailing zeros.
 */
export function formatConversion(value: number, decimals: number = 4): string {
  if (!Number.isFinite(value)) return '—';
  const normalized = value === 0 ? 0 : value;
  if (Number.isInteger(normalized)) return normalized.toString();
  if (Math.abs(normalized) >= 1e12) {
    return Number.parseFloat(normalized.toPrecision(12)).toString();
  }
  const rounded = Number.parseFloat(normalized.toFixed(decimals));
  return (rounded === 0 ? 0 : rounded).toString();
}

/**
 * Format a value fixed to a given number of decimal places (e.g. 2 decimals for quick readouts).
 */
export function formatFixed(value: number, decimals: number = 2): string {
  if (!Number.isFinite(value)) return '—';
  const normalized = value === 0 ? 0 : value;
  const fixed = normalized.toFixed(decimals);
  return Number(fixed) === 0 ? (0).toFixed(decimals) : fixed;
}

/**
 * Generate a conversion table for quick reference using consistent rounding.
 */
export function generateConversionTable(
  from: ConversionUnit,
  to: ConversionUnit,
  values: number[]
): Array<{ from: number; to: number; rounded2: string }> {
  return values.map((v) => {
    const exact = convert(v, from, to);
    return {
      from: v,
      to: Number.parseFloat(exact.toFixed(4)),
      rounded2: formatFixed(exact, 2),
    };
  });
}

/**
 * Common conversion table values for each unit pair.
 * Includes high-demand Search Console lookup speeds and everyday benchmarks.
 */
export function getCommonValues(from: ConversionUnit, to: ConversionUnit): number[] {
  const commonSets: Record<string, number[]> = {
    'kmh-mph': [
      1, 5, 10, 15, 18, 20, 25, 30, 32, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80,
      90, 100, 110, 120, 130, 140, 150, 160, 180, 200, 250, 300,
    ],
    'mph-kmh': [
      1, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70, 75, 80, 85, 90,
      100, 110, 120, 150, 200,
    ],
    'knots-kmh': [
      1, 2, 5, 10, 12, 15, 20, 25, 30, 35, 40, 50, 60, 80, 100, 120, 150, 200,
      250, 300, 450, 500,
    ],
    'ms-kmh': [
      1, 2, 3, 4, 5, 8, 10, 12, 15, 20, 25, 30, 35, 40, 50, 60, 80, 100, 150,
      200, 343,
    ],
    'kmh-knots': [1, 5, 10, 20, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300, 500, 900],
    'kmh-ms': [1, 3.6, 5, 10, 15, 20, 30, 36, 50, 60, 72, 80, 90, 100, 120, 150, 200, 250],
    'mph-knots': [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 70, 80, 100, 120, 150, 200],
    'mph-ms': [1, 5, 10, 15, 20, 25, 30, 40, 45, 50, 60, 70, 80, 100, 120, 150],
    'knots-mph': [1, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 120, 150, 200, 300, 500],
    'knots-ms': [1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 300],
    'ms-mph': [1, 2, 5, 10, 15, 20, 25, 30, 35, 40, 50, 60, 75, 100, 150, 200, 343],
    'ms-knots': [1, 2, 5, 10, 15, 20, 25, 30, 40, 50, 60, 80, 100, 150, 200, 300],
  };

  return commonSets[`${from}-${to}`] ?? [1, 5, 10, 20, 30, 40, 50, 60, 80, 100, 150, 200];
}

/**
 * Get the conversion formula as a human-readable string
 */
export function getFormula(from: ConversionUnit, to: ConversionUnit): string {
  if (from === to) return `${UNITS[to].label} = ${UNITS[from].label}`;

  const formulas: Record<string, string> = {
    'kmh-mph': 'mph = km/h ÷ 1.609344 (≈ km/h × 0.621371)',
    'mph-kmh': 'km/h = mph × 1.609344',
    'knots-kmh': 'km/h = knots × 1.852',
    'kmh-knots': 'knots = km/h ÷ 1.852 (≈ km/h × 0.539957)',
    'ms-kmh': 'km/h = m/s × 3.6',
    'kmh-ms': 'm/s = km/h ÷ 3.6',
    'ms-mph': 'mph = m/s ÷ 0.44704 (≈ m/s × 2.236936)',
    'mph-ms': 'm/s = mph × 0.44704',
    'knots-mph': 'mph = knots × 1.852 ÷ 1.609344 (≈ knots × 1.150779)',
    'mph-knots': 'knots = mph × 1.609344 ÷ 1.852 (≈ mph × 0.868976)',
    'ms-knots': 'knots = m/s × 3.6 ÷ 1.852 (≈ m/s × 1.943844)',
    'knots-ms': 'm/s = knots × 1852 ÷ 3600 (≈ knots × 0.514444)',
  };

  return (
    formulas[`${from}-${to}`] ||
    `${UNITS[to].label} = ${UNITS[from].label} × ${(UNITS[from].toBase / UNITS[to].toBase).toFixed(6)}`
  );
}

/**
 * All valid conversion pairs (for generating pages)
 */
export const CONVERSION_PAIRS: Array<{
  from: ConversionUnit;
  to: ConversionUnit;
  slug: string;
  title: string;
}> = [
  { from: 'kmh', to: 'mph', slug: 'kmh-to-mph', title: 'km/h to mph' },
  { from: 'mph', to: 'kmh', slug: 'mph-to-kmh', title: 'mph to km/h' },
  { from: 'knots', to: 'kmh', slug: 'knots-to-kmh', title: 'Knots to km/h' },
  { from: 'ms', to: 'kmh', slug: 'mps-to-kmh', title: 'm/s to km/h' },
  { from: 'kmh', to: 'knots', slug: 'kmh-to-knots', title: 'km/h to knots' },
  { from: 'kmh', to: 'ms', slug: 'kmh-to-mps', title: 'km/h to m/s' },
  { from: 'mph', to: 'knots', slug: 'mph-to-knots', title: 'mph to knots' },
  { from: 'mph', to: 'ms', slug: 'mph-to-mps', title: 'mph to m/s' },
  { from: 'knots', to: 'mph', slug: 'knots-to-mph', title: 'Knots to mph' },
  { from: 'knots', to: 'ms', slug: 'knots-to-mps', title: 'Knots to m/s' },
  { from: 'ms', to: 'mph', slug: 'mps-to-mph', title: 'm/s to mph' },
  { from: 'ms', to: 'knots', slug: 'mps-to-knots', title: 'm/s to knots' },
];
