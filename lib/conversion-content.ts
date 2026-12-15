import {
  type ConversionUnit,
  convert,
  formatConversion,
  formatFixed,
} from './conversion-engine';

export interface WorkedExample {
  input: number;
  label: string;
  context: string;
  steps: string[];
}

export interface PairFaq {
  question: string;
  answer: string;
}

export interface PairSeoContent {
  slug: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  subtitle: string;
  introParagraphs: string[];
  quickValues: number[];
  presets: number[];
  formulaDerivation: string;
  mentalShortcut: string;
  workedExamples: WorkedExample[];
  applications: Array<{ title: string; detail: string }>;
  faqs: PairFaq[];
  relatedGuideSlugs: Array<{ slug: string; label: string }>;
  reverseSlug: string;
}

function buildExample(
  input: number,
  from: ConversionUnit,
  to: ConversionUnit,
  label: string,
  context: string,
  stepBuilder: (exact4: string, rounded2: string) => string[]
): WorkedExample {
  const result = convert(input, from, to);
  const exact4 = formatConversion(result, 4);
  const rounded2 = formatFixed(result, 2);
  return {
    input,
    label,
    context,
    steps: stepBuilder(exact4, rounded2),
  };
}

export const PAIR_CONTENT: Record<string, PairSeoContent> = {
  'kmh-to-mph': {
    slug: 'kmh-to-mph',
    seoTitle: 'km/h to mph Converter (kph to mph) — Calculator & Chart',
    seoDescription:
      'Convert km/h (kph) to mph accurately with our free calculator, formula (÷ 1.609344), quick answers (18, 20, 30, 32, 150, 250 kph), and speed table.',
    h1: 'km/h to mph Converter (kmh & kph)',
    subtitle:
      'Convert kilometers per hour (km/h, kmh, or kph) to miles per hour (mph) using exact international conversion factors.',
    introParagraphs: [
      'Kilometers per hour (written as km/h, and commonly abbreviated as kph or kmh) is the standard road speed unit in most countries worldwide, whereas miles per hour (mph) is used in the United States, the United Kingdom, and a few territories.',
      'To convert km/h to mph accurately, divide the speed in km/h by 1.609344 (or multiply by 0.621371192). Every number below uses this exact mathematical relationship so the quick answers, table, and interactive calculator always match.',
    ],
    quickValues: [32, 150, 250, 30, 18, 20],
    presets: [18, 20, 30, 32, 100, 150, 250],
    formulaDerivation:
      'By international agreement (1959), 1 international mile equals exactly 1,609.344 meters (1.609344 km). Dividing kilometers per hour by 1.609344 converts directly to miles per hour: mph = km/h ÷ 1.609344 ≈ km/h × 0.621371.',
    mentalShortcut:
      'For a quick mental estimate while driving, multiply km/h by 0.6 (or take half and add 10% of the original speed). For example, 100 km/h × 0.6 = 60 mph (actual: 62.14 mph); 50 km/h × 0.6 = 30 mph (actual: 31.07 mph).',
    workedExamples: [
      buildExample(
        32,
        'kmh',
        'mph',
        '32 kph (km/h) to mph',
        'Common neighborhood or low-speed urban zone limit (roughly 20 mph).',
        (exact4, rounded2) => [
          'Formula: mph = km/h ÷ 1.609344',
          'Calculation: 32 ÷ 1.609344 = 19.883878... mph',
          `Result: ${exact4} mph (${rounded2} mph rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        150,
        'kmh',
        'mph',
        '150 kph (km/h) to mph',
        'High-speed rail segment, motorsport straight, or Autobahn cruising comparison.',
        (exact4, rounded2) => [
          'Formula: mph = km/h ÷ 1.609344',
          'Calculation: 150 ÷ 1.609344 = 93.205679... mph',
          `Result: ${exact4} mph (${rounded2} mph rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        250,
        'kmh',
        'mph',
        '250 kph (km/h) to mph',
        'Electronic speed limiter benchmark on performance cars and high-speed passenger trains.',
        (exact4, rounded2) => [
          'Formula: mph = km/h ÷ 1.609344',
          'Calculation: 250 ÷ 1.609344 = 155.342798... mph',
          `Result: ${exact4} mph (${rounded2} mph rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        18,
        'kmh',
        'mph',
        '18 kph (km/h) to mph',
        'Moderate urban cycling pace or e-scooter cruising speed.',
        (exact4, rounded2) => [
          'Formula: mph = km/h ÷ 1.609344',
          'Calculation: 18 ÷ 1.609344 = 11.184681... mph',
          `Result: ${exact4} mph (${rounded2} mph rounded to 2 decimal places)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'International Road Travel',
        detail:
          'Drivers from the US or UK renting vehicles in Europe, Canada, Australia, or Asia often need to translate 30, 50, 80, 100, and 120 km/h road signs into familiar mph speeds.',
      },
      {
        title: 'Cycling, Running & E-Bikes',
        detail:
          'Many European e-bike assist limits are set at 25 km/h (15.53 mph), while fitness trackers report splits in km/h or mph depending on user settings.',
      },
      {
        title: 'Automotive & Rail Specs',
        detail:
          'Manufacturers frequently list top speeds and 0–100 km/h benchmarks or 250 km/h electronic limiters in metric units, which convert cleanly to 62.14 mph and 155.34 mph.',
      },
    ],
    faqs: [
      {
        question: 'Are km/h, kmh, and kph the same unit?',
        answer:
          'Yes. km/h is the standard SI symbol for kilometers per hour, while kph and kmh are informal abbreviations representing the exact same speed unit.',
      },
      {
        question: 'What is 32 kph in mph?',
        answer: `32 km/h (kph) equals ${formatConversion(convert(32, 'kmh', 'mph'), 4)} mph, or ${formatFixed(convert(32, 'kmh', 'mph'), 2)} mph rounded to two decimal places (just under a 20 mph speed zone).`,
      },
      {
        question: 'What is 150 kph in mph?',
        answer: `150 km/h (kph) equals ${formatConversion(convert(150, 'kmh', 'mph'), 4)} mph (${formatFixed(convert(150, 'kmh', 'mph'), 2)} mph rounded to two decimal places).`,
      },
      {
        question: 'What is 250 kph in mph?',
        answer: `250 km/h (kph) equals ${formatConversion(convert(250, 'kmh', 'mph'), 4)} mph (${formatFixed(convert(250, 'kmh', 'mph'), 2)} mph rounded to two decimal places).`,
      },
      {
        question: 'What is the easiest formula to convert km/h to mph?',
        answer:
          'Divide km/h by 1.609344 for an exact answer, or multiply by 0.621371. For rough mental math on the road, multiplying km/h by 0.6 gives a close estimate.',
      },
    ],
    relatedGuideSlugs: [
      { slug: 'kmh-vs-mph', label: 'km/h vs mph Guide' },
      { slug: 'gps-speed-vs-car-speedometer', label: 'GPS vs Car Speedometer' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'mph-to-kmh',
  },

  'mph-to-kmh': {
    slug: 'mph-to-kmh',
    seoTitle: 'mph to km/h Converter (mph to kph) — Calculator & Chart',
    seoDescription:
      'Convert mph to km/h (kph) using the exact factor (× 1.609344). Includes free calculator, quick answers (10, 20, 45, 60 mph), worked examples, and chart.',
    h1: 'mph to km/h Converter (mph to kph)',
    subtitle:
      'Convert miles per hour (mph) to kilometers per hour (km/h, kmh, or kph) with exact arithmetic and road-ready reference tables.',
    introParagraphs: [
      'Miles per hour (mph) is the everyday speed standard on roads in the United States and the United Kingdom. When comparing vehicle performance, weather wind speeds, or speed limits with metric regions, you need kilometers per hour (km/h, also written kph or kmh).',
      'Because 1 international mile is defined as exactly 1.609344 kilometers, multiplying any mph speed by 1.609344 gives the exact km/h equivalent.',
    ],
    quickValues: [10, 20, 30, 45, 60, 70],
    presets: [10, 20, 30, 45, 60, 70, 100],
    formulaDerivation:
      '1 mile = 1,760 yards = 5,280 feet = 1,609.344 meters exactly. Therefore, multiplying miles per hour by 1.609344 yields exact kilometers per hour: km/h = mph × 1.609344.',
    mentalShortcut:
      'To estimate mph to km/h in your head, multiply by 1.6 (take the mph value, add half of it, then add 10% of the original). For 60 mph: 60 + 30 + 6 = 96 km/h (exact: 96.56 km/h).',
    workedExamples: [
      buildExample(
        10,
        'mph',
        'kmh',
        '10 mph to kph (km/h)',
        'Low-speed parking lot, shared driveway, or marina speed limit.',
        (exact4, rounded2) => [
          'Formula: km/h = mph × 1.609344',
          'Calculation: 10 × 1.609344 = 16.09344 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        20,
        'mph',
        'kmh',
        '20 mph to kph (km/h)',
        'Standard UK/US school zone and residential street speed limit.',
        (exact4, rounded2) => [
          'Formula: km/h = mph × 1.609344',
          'Calculation: 20 × 1.609344 = 32.18688 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        45,
        'mph',
        'kmh',
        '45 mph to kph (km/h)',
        'Typical US suburban arterial road or rural connector speed limit.',
        (exact4, rounded2) => [
          'Formula: km/h = mph × 1.609344',
          'Calculation: 45 × 1.609344 = 72.42048 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h rounded to 2 decimal places)`,
        ]
      ),
      buildExample(
        60,
        'mph',
        'kmh',
        '60 mph to kph (km/h)',
        'Classic US highway speed and automotive 0–60 mph acceleration benchmark.',
        (exact4, rounded2) => [
          'Formula: km/h = mph × 1.609344',
          'Calculation: 60 × 1.609344 = 96.56064 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h rounded to 2 decimal places)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Cross-Border Driving (US/Canada & UK/EU)',
        detail:
          'When driving a vehicle calibrated in mph across borders into Canada, Mexico, or continental Europe, knowing that 30 mph ≈ 48 km/h and 60 mph ≈ 97 km/h helps you read metric speed signs safely.',
      },
      {
        title: 'Automotive Acceleration Benchmarks',
        detail:
          'US reviews often quote 0–60 mph times while international manufacturers quote 0–100 km/h (62.14 mph). Converting 60 mph to 96.56 km/h shows why 0–100 km/h times are slightly slower.',
      },
      {
        title: 'Sports & Weather Reporting',
        detail:
          'Baseball pitch speeds, tennis serves, and hurricane wind ratings are commonly reported in mph in the US and converted to km/h internationally.',
      },
    ],
    faqs: [
      {
        question: 'What is 10 mph in kph (km/h)?',
        answer: `10 mph equals exactly 16.09344 km/h, which rounds to ${formatConversion(convert(10, 'mph', 'kmh'), 4)} km/h (or ${formatFixed(convert(10, 'mph', 'kmh'), 2)} km/h to two decimal places).`,
      },
      {
        question: 'What is 20 mph in km/h?',
        answer: `20 mph equals exactly 32.18688 km/h, displayed as ${formatConversion(convert(20, 'mph', 'kmh'), 4)} km/h (${formatFixed(convert(20, 'mph', 'kmh'), 2)} km/h to two decimals).`,
      },
      {
        question: 'What is 45 mph and 60 mph in km/h?',
        answer: `45 mph equals ${formatConversion(convert(45, 'mph', 'kmh'), 4)} km/h (${formatFixed(convert(45, 'mph', 'kmh'), 2)} km/h), and 60 mph equals ${formatConversion(convert(60, 'mph', 'kmh'), 4)} km/h (${formatFixed(convert(60, 'mph', 'kmh'), 2)} km/h).`,
      },
      {
        question: 'What is the exact formula for mph to km/h?',
        answer:
          'Multiply miles per hour by 1.609344. That factor is exact because one international mile is defined as 1,609.344 meters.',
      },
      {
        question: 'Are kph, kmh, and km/h interchangeable?',
        answer:
          'Yes. All three refer to kilometers per hour. km/h is the formal scientific notation, while kph and kmh are common abbreviations used in searches and speedometers.',
      },
    ],
    relatedGuideSlugs: [
      { slug: 'kmh-vs-mph', label: 'km/h vs mph Guide' },
      { slug: 'speedometer-accuracy', label: 'Speedometer Accuracy' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'kmh-to-mph',
  },

  'knots-to-kmh': {
    slug: 'knots-to-kmh',
    seoTitle: 'Knots to km/h Converter (kt to kph) — Exact Formula & Chart',
    seoDescription:
      'Convert knots to km/h accurately using the exact nautical definition (1 knot = 1.852 km/h). Includes free calculator, marine & aviation chart, and examples.',
    h1: 'Knots to km/h Converter (kt to kph)',
    subtitle:
      'Convert nautical knots into kilometers per hour (km/h) using the exact international maritime standard.',
    introParagraphs: [
      'A knot equals one international nautical mile per hour, used worldwide in shipping, sailing, aviation, and tropical cyclone forecasts. Because a nautical mile is defined as exactly 1,852 meters, converting knots to km/h is exact: multiply knots by 1.852.',
      'This tool computes exact conversions with zero truncation error and pairs an instant calculator with marine, wind, and aircraft reference benchmarks.',
    ],
    quickValues: [10, 20, 30, 50, 100, 450],
    presets: [10, 20, 30, 50, 100, 250, 450],
    formulaDerivation:
      'One international nautical mile equals exactly 1,852 meters (1.852 km). Therefore, 1 knot = 1.852 km/h exactly: km/h = knots × 1.852.',
    mentalShortcut:
      'To estimate knots to km/h quickly, double the knot value and subtract 10% (which equals multiplying by 1.8). For 50 knots: 100 − 10 = 90 km/h (exact: 92.6 km/h).',
    workedExamples: [
      buildExample(
        20,
        'knots',
        'kmh',
        '20 knots to km/h',
        'Fast recreational motorboat cruising speed or strong gale wind gust.',
        (exact4, rounded2) => [
          'Formula: km/h = knots × 1.852',
          'Calculation: 20 × 1.852 = 37.04 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
      buildExample(
        100,
        'knots',
        'kmh',
        '100 knots to km/h',
        'Light single-engine aircraft cruising speed or major hurricane sustained winds.',
        (exact4, rounded2) => [
          'Formula: km/h = knots × 1.852',
          'Calculation: 100 × 1.852 = 185.2 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
      buildExample(
        450,
        'knots',
        'kmh',
        '450 knots to km/h',
        'Typical commercial jetliner cruise speed at altitude.',
        (exact4, rounded2) => [
          'Formula: km/h = knots × 1.852',
          'Calculation: 450 × 1.852 = 833.4 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Marine & Boating Navigation',
        detail:
          'Chartplotters and harbor limits use knots because 1 nautical mile corresponds to 1 minute of Earth latitude. Converting to km/h makes boat speeds easier to compare with land vehicles.',
      },
      {
        title: 'Aviation Ground Speed',
        detail:
          'Airspeed indicators and air traffic control use knots, while passengers often check flight trackers in km/h.',
      },
      {
        title: 'Marine Weather & Wind Forecasts',
        detail:
          'Meteorological agencies frequently issue marine wind advisories in knots, which translate directly to km/h using × 1.852.',
      },
    ],
    faqs: [
      {
        question: 'How many km/h is 1 knot?',
        answer: '1 knot is equal to exactly 1.852 kilometers per hour (km/h).',
      },
      {
        question: 'What is 100 knots in km/h?',
        answer: '100 knots equals exactly 185.2 km/h (100 × 1.852).',
      },
      {
        question: 'Why do boats and planes still use knots?',
        answer:
          'One nautical mile equals one minute of latitude (1/60th of a degree), making distance and speed calculations directly compatible with latitude/longitude navigation charts.',
      },
      {
        question: 'Does the GPS speedometer support knots?',
        answer:
          'Yes. You can switch the online GPS speedometer between km/h, mph, knots, and m/s at any time.',
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
      { slug: 'how-gps-speed-works', label: 'How GPS Speed Works' },
    ],
    reverseSlug: 'kmh-to-knots',
  },

  'mps-to-kmh': {
    slug: 'mps-to-kmh',
    seoTitle: 'm/s to km/h Converter — Exact Formula (× 3.6) & Chart',
    seoDescription:
      'Convert meters per second (m/s) to kilometers per hour (km/h) with the exact × 3.6 formula, worked physics and wind examples, calculator, and speed table.',
    h1: 'm/s to km/h Converter',
    subtitle:
      'Convert meters per second (m/s) to kilometers per hour (km/h) using the exact 3.6 conversion factor.',
    introParagraphs: [
      'Meters per second (m/s) is the International System (SI) base unit for speed and velocity, standard in physics, meteorology, sports biomechanics, and browser Geolocation APIs. Kilometers per hour (km/h) is more intuitive for road speeds and everyday comparisons.',
      'Since there are 3,600 seconds in an hour and 1,000 meters in a kilometer, multiplying m/s by 3,600 ÷ 1,000 (= 3.6) converts any m/s reading into exact km/h.',
    ],
    quickValues: [1, 5, 10, 15, 25, 30],
    presets: [1, 5, 10, 15, 20, 30, 343],
    formulaDerivation:
      '1 m/s × 3,600 seconds/hour ÷ 1,000 meters/kilometer = 3.6 km/h. Therefore, km/h = m/s × 3.6 exactly.',
    mentalShortcut:
      'Multiply m/s by 3.6: multiply by 4 and subtract 10% of that product (4 × 0.9 = 3.6). For 10 m/s: 10 × 4 = 40, minus 4 = 36 km/h exact!',
    workedExamples: [
      buildExample(
        10,
        'ms',
        'kmh',
        '10 m/s to km/h',
        'World-class sprinter average velocity over 100 meters (100 m in 10 s).',
        (exact4, rounded2) => [
          'Formula: km/h = m/s × 3.6',
          'Calculation: 10 × 3.6 = 36 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
      buildExample(
        25,
        'ms',
        'kmh',
        '25 m/s to km/h',
        'Strong storm wind speed or highway cruising speed (90 km/h).',
        (exact4, rounded2) => [
          'Formula: km/h = m/s × 3.6',
          'Calculation: 25 × 3.6 = 90 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
      buildExample(
        343,
        'ms',
        'kmh',
        '343 m/s to km/h',
        'Approximate speed of sound in dry air at 20°C (Mach 1).',
        (exact4, rounded2) => [
          'Formula: km/h = m/s × 3.6',
          'Calculation: 343 × 3.6 = 1234.8 km/h',
          `Result: ${exact4} km/h (${rounded2} km/h)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Physics & Engineering Calculations',
        detail:
          'Kinematics equations produce velocities in m/s; multiplying by 3.6 translates lab calculations into road-relevant km/h values.',
      },
      {
        title: 'Meteorology & Wind Engineering',
        detail:
          'Anemometers and scientific weather datasets often log wind gusts in m/s, which need × 3.6 conversion for public weather advisories.',
      },
      {
        title: 'GPS & Telemetry Sensors',
        detail:
          'The W3C Browser Geolocation API reports raw GPS speed in m/s, which our GPS speedometer converts automatically to km/h, mph, or knots.',
      },
    ],
    faqs: [
      {
        question: 'Why do you multiply m/s by 3.6 to get km/h?',
        answer:
          'Because 1 hour equals 3,600 seconds and 1 kilometer equals 1,000 meters: 3,600 ÷ 1,000 = 3.6.',
      },
      {
        question: 'What is 10 m/s in km/h?',
        answer: '10 m/s equals exactly 36 km/h (10 × 3.6).',
      },
      {
        question: 'What is 20 m/s in km/h?',
        answer: '20 m/s equals exactly 72 km/h (20 × 3.6).',
      },
      {
        question: 'How do you convert km/h back to m/s?',
        answer: 'Divide km/h by 3.6. For example, 72 km/h ÷ 3.6 = 20 m/s.',
      },
    ],
    relatedGuideSlugs: [
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
      { slug: 'how-gps-speed-works', label: 'How GPS Speed Works' },
      { slug: 'kmh-vs-mph', label: 'km/h vs mph Guide' },
    ],
    reverseSlug: 'kmh-to-mps',
  },

  'kmh-to-knots': {
    slug: 'kmh-to-knots',
    seoTitle: 'km/h to Knots Converter (kph to kt) — Calculator & Chart',
    seoDescription:
      'Convert kilometers per hour (km/h) to knots accurately (km/h ÷ 1.852). Free calculator, conversion formula, aviation/marine examples, and reference table.',
    h1: 'km/h to Knots Converter',
    subtitle:
      'Convert metric road or wind speeds in km/h to nautical knots for marine and aviation navigation.',
    introParagraphs: [
      'Converting km/h to knots is essential when comparing land wind forecasts, drone speeds, or car speeds with nautical charts and aviation instruments.',
      'Because 1 knot is defined as exactly 1.852 km/h, dividing km/h by 1.852 converts metric speed cleanly into knots.',
    ],
    quickValues: [10, 30, 50, 100, 200, 900],
    presets: [10, 30, 50, 100, 200, 500, 900],
    formulaDerivation:
      'Since 1 knot = 1.852 km/h exactly, dividing kilometers per hour by 1.852 gives exact knots: knots = km/h ÷ 1.852 (≈ km/h × 0.539957).',
    mentalShortcut:
      'Take half of the km/h value and add about 8% of that half (roughly × 0.54). For 100 km/h: 50 + 4 = 54 knots (exact: 53.9957 knots).',
    workedExamples: [
      buildExample(
        50,
        'kmh',
        'knots',
        '50 km/h to knots',
        'Gale-force wind warning or urban speed translated to marine units.',
        (exact4, rounded2) => [
          'Formula: knots = km/h ÷ 1.852',
          'Calculation: 50 ÷ 1.852 = 26.9978... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
      buildExample(
        900,
        'kmh',
        'knots',
        '900 km/h to knots',
        'Long-haul airliner cruising speed converted to airspeed knots.',
        (exact4, rounded2) => [
          'Formula: knots = km/h ÷ 1.852',
          'Calculation: 900 ÷ 1.852 = 485.9611... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Sailing & Wind Planning',
        detail:
          'Weather apps often show coastal wind gusts in km/h, while sailors plan sail reefing thresholds in knots.',
      },
      {
        title: 'Flight & Drone Operations',
        detail:
          'Pilots cross-check ground speed limits and wind shear forecasts between metric weather maps and aviation knot charts.',
      },
    ],
    faqs: [
      {
        question: 'How do you convert km/h to knots?',
        answer: 'Divide km/h by 1.852 (or multiply by approximately 0.539957).',
      },
      {
        question: 'What is 100 km/h in knots?',
        answer: `100 km/h equals ${formatConversion(convert(100, 'kmh', 'knots'), 4)} knots (${formatFixed(convert(100, 'kmh', 'knots'), 2)} knots).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'knots-to-kmh',
  },

  'kmh-to-mps': {
    slug: 'kmh-to-mps',
    seoTitle: 'km/h to m/s Converter (kph to m/s) — Formula (÷ 3.6) & Chart',
    seoDescription:
      'Convert km/h to meters per second (m/s) using the exact ÷ 3.6 formula. Free calculator, physics worked examples, stopping distance context, and table.',
    h1: 'km/h to m/s Converter',
    subtitle:
      'Convert kilometers per hour (km/h) to meters per second (m/s) by dividing by 3.6.',
    introParagraphs: [
      'Converting road speeds from km/h to meters per second (m/s) reveals exactly how many meters a vehicle covers each second—vital for stopping distance analysis, physics homework, and sensor engineering.',
      'Divide any km/h value by 3.6 to get exact meters per second.',
    ],
    quickValues: [3.6, 18, 36, 50, 72, 100],
    presets: [3.6, 18, 36, 50, 72, 100, 120],
    formulaDerivation:
      '1 km/h = 1,000 meters ÷ 3,600 seconds = 1 / 3.6 m/s. Therefore, m/s = km/h ÷ 3.6 exactly.',
    mentalShortcut:
      'Divide km/h by 4 and add 11% of the result (since 1 / 3.6 = 0.2778 ≈ 0.25 × 1.11). Or remember key multiples of 3.6: 36 km/h = 10 m/s, 72 km/h = 20 m/s, 108 km/h = 30 m/s.',
    workedExamples: [
      buildExample(
        50,
        'kmh',
        'ms',
        '50 km/h to m/s',
        'Distance covered every second in an urban 50 km/h zone during driver reaction time.',
        (exact4, rounded2) => [
          'Formula: m/s = km/h ÷ 3.6',
          'Calculation: 50 ÷ 3.6 = 13.8889... m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
      buildExample(
        100,
        'kmh',
        'ms',
        '100 km/h to m/s',
        'Highway speed translated into meters traveled per second.',
        (exact4, rounded2) => [
          'Formula: m/s = km/h ÷ 3.6',
          'Calculation: 100 ÷ 3.6 = 27.7778... m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Road Safety & Stopping Distance',
        detail:
          'At 100 km/h (27.78 m/s), a 1.5-second driver reaction time covers over 41 meters before the brakes are even applied.',
      },
      {
        title: 'Physics & Fluid Dynamics',
        detail:
          'Kinetic energy (½mv²) and aerodynamic drag formulas require velocity in SI meters per second rather than km/h.',
      },
    ],
    faqs: [
      {
        question: 'How do you convert km/h to m/s?',
        answer: 'Divide km/h by 3.6. For instance, 36 km/h ÷ 3.6 = 10 m/s.',
      },
      {
        question: 'How many meters per second is 100 km/h?',
        answer: `100 km/h equals ${formatConversion(convert(100, 'kmh', 'ms'), 4)} m/s (${formatFixed(convert(100, 'kmh', 'ms'), 2)} m/s).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
      { slug: 'how-gps-speed-works', label: 'How GPS Speed Works' },
    ],
    reverseSlug: 'mps-to-kmh',
  },

  'mph-to-knots': {
    slug: 'mph-to-knots',
    seoTitle: 'mph to Knots Converter (mph to kt) — Calculator & Chart',
    seoDescription:
      'Convert miles per hour (mph) to nautical knots accurately (mph × 0.868976). Free calculator, worked examples, marine/aviation speed chart, and formula.',
    h1: 'mph to Knots Converter',
    subtitle:
      'Convert statute miles per hour (mph) to nautical knots for boating, sailing, and flight planning.',
    introParagraphs: [
      'Land vehicles and US wind reports measure speed in statute miles per hour (mph), whereas boats and aircraft use knots (nautical miles per hour). Because a nautical mile (1,852 m) is longer than a statute mile (1,609.344 m), a speed in knots is always numerically smaller than the same speed in mph.',
      'Multiply mph by 1.609344 ÷ 1.852 (approximately 0.868976) to get exact knots.',
    ],
    quickValues: [10, 20, 30, 50, 100, 150],
    presets: [10, 20, 30, 50, 100, 150],
    formulaDerivation:
      'knots = mph × (1,609.344 ÷ 1,852) ≈ mph × 0.86897624.',
    mentalShortcut:
      'Subtract about 13% from the mph speed (roughly 1/8th off). For 80 mph: 80 − 10 = 70 knots (exact: 69.52 knots).',
    workedExamples: [
      buildExample(
        50,
        'mph',
        'knots',
        '50 mph to knots',
        'High-performance speedboat or gale-force coastal wind speed.',
        (exact4, rounded2) => [
          'Formula: knots = mph × 1.609344 ÷ 1.852',
          'Calculation: 50 × 0.86897624 = 43.4488... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
      buildExample(
        100,
        'mph',
        'knots',
        '100 mph to knots',
        'Comparing hurricane wind gusts or small aircraft ground speed.',
        (exact4, rounded2) => [
          'Formula: knots = mph × 1.609344 ÷ 1.852',
          'Calculation: 100 × 0.86897624 = 86.8976... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Boating & Marine Forecasts',
        detail:
          'Translates road-familiar mph boat specs or weather station wind readings into marine chart knots.',
      },
      {
        title: 'Aviation Crosswind Checks',
        detail:
          'Converts local airport surface reports given in mph into knots used on runway crosswind charts.',
      },
    ],
    faqs: [
      {
        question: 'Is 1 knot faster than 1 mph?',
        answer: 'Yes. 1 knot equals approximately 1.15078 mph, so 1 mph equals 0.868976 knots.',
      },
      {
        question: 'What is 100 mph in knots?',
        answer: `100 mph equals ${formatConversion(convert(100, 'mph', 'knots'), 4)} knots (${formatFixed(convert(100, 'mph', 'knots'), 2)} knots).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'knots-to-mph',
  },

  'mph-to-mps': {
    slug: 'mph-to-mps',
    seoTitle: 'mph to m/s Converter — Exact Formula (× 0.44704) & Chart',
    seoDescription:
      'Convert miles per hour (mph) to meters per second (m/s) using the exact factor (mph × 0.44704). Free calculator, worked examples, and conversion chart.',
    h1: 'mph to m/s Converter',
    subtitle:
      'Convert miles per hour (mph) to SI meters per second (m/s) with the exact 0.44704 factor.',
    introParagraphs: [
      'When analyzing vehicle crash energy, baseball pitches, or wind loads in scientific equations, speeds reported in mph must be converted into SI meters per second (m/s).',
      'Since 1 mile = 1,609.344 meters and 1 hour = 3,600 seconds, 1 mph equals exactly 0.44704 m/s.',
    ],
    quickValues: [10, 25, 45, 60, 70, 100],
    presets: [10, 25, 45, 60, 70, 100],
    formulaDerivation:
      '1 mph = 1,609.344 m ÷ 3,600 s = 0.44704 m/s exactly. Multiply mph by 0.44704.',
    mentalShortcut:
      'Take 45% of the mph number (half minus 10% of that half). For 60 mph: half is 30, minus 3 = 27 m/s (exact: 26.8224 m/s).',
    workedExamples: [
      buildExample(
        60,
        'mph',
        'ms',
        '60 mph to m/s',
        'US highway speed expressed in meters per second.',
        (exact4, rounded2) => [
          'Formula: m/s = mph × 0.44704',
          'Calculation: 60 × 0.44704 = 26.8224 m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
      buildExample(
        100,
        'mph',
        'ms',
        '100 mph to m/s',
        'Major-league fastball speed or track velocity in physics units.',
        (exact4, rounded2) => [
          'Formula: m/s = mph × 0.44704',
          'Calculation: 100 × 0.44704 = 44.704 m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Sports Science & Ballistics',
        detail:
          'Converts radar-gun readings in mph (baseball pitches, golf ball speed) into m/s for aerodynamic modeling.',
      },
      {
        title: 'Physics & Traffic Accident Reconstruction',
        detail:
          'Translates US speed limits (25, 45, 60, 70 mph) into m/s for braking distance and momentum calculations.',
      },
    ],
    faqs: [
      {
        question: 'What is the exact conversion factor from mph to m/s?',
        answer: 'Multiply mph by exactly 0.44704 to get meters per second.',
      },
      {
        question: 'What is 60 mph in m/s?',
        answer: `60 mph equals exactly 26.8224 m/s (${formatFixed(convert(60, 'mph', 'ms'), 2)} m/s).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
      { slug: 'kmh-vs-mph', label: 'km/h vs mph Guide' },
    ],
    reverseSlug: 'mps-to-mph',
  },

  'knots-to-mph': {
    slug: 'knots-to-mph',
    seoTitle: 'Knots to mph Converter (kt to mph) — Calculator & Chart',
    seoDescription:
      'Convert knots to miles per hour (mph) accurately (knots × 1.15078). Free marine and aviation speed calculator, worked examples, and conversion chart.',
    h1: 'Knots to mph Converter',
    subtitle:
      'Convert nautical knots to statute miles per hour (mph) for boating, flight speeds, and weather tracking.',
    introParagraphs: [
      'A knot is one nautical mile per hour (1,852 meters per hour), roughly 15% faster than a statute mile per hour (1,609.344 meters per hour).',
      'To convert knots to mph, multiply by 1.852 ÷ 1.609344 (approximately 1.150779).',
    ],
    quickValues: [10, 20, 30, 50, 100, 450],
    presets: [10, 20, 30, 50, 100, 250, 450],
    formulaDerivation:
      '1 knot = 1.852 km/h and 1 mph = 1.609344 km/h, so mph = knots × (1.852 ÷ 1.609344) ≈ knots × 1.15077945.',
    mentalShortcut:
      'Add roughly 15% to the knot speed. For 20 knots: 20 + 3 = 23 mph (exact: 23.02 mph).',
    workedExamples: [
      buildExample(
        20,
        'knots',
        'mph',
        '20 knots to mph',
        'Cruising boat speed or small craft advisory wind speed.',
        (exact4, rounded2) => [
          'Formula: mph = knots × 1.852 ÷ 1.609344',
          'Calculation: 20 × 1.15077945 = 23.0156... mph',
          `Result: ${exact4} mph (${rounded2} mph)`,
        ]
      ),
      buildExample(
        100,
        'knots',
        'mph',
        '100 knots to mph',
        'Light aircraft airspeed or Category 3 hurricane wind benchmark.',
        (exact4, rounded2) => [
          'Formula: mph = knots × 1.852 ÷ 1.609344',
          'Calculation: 100 × 1.15077945 = 115.0779... mph',
          `Result: ${exact4} mph (${rounded2} mph)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Hurricane & Coastal Wind Reports',
        detail:
          'National Hurricane Center advisories originate in knots and are converted to mph for public news alerts.',
      },
      {
        title: 'Recreational Boating',
        detail:
          'Boaters switching between marine chartplotters (knots) and highway towing familiarity (mph) use the × 1.151 ratio.',
      },
    ],
    faqs: [
      {
        question: 'How many mph is 1 knot?',
        answer: '1 knot equals approximately 1.15078 miles per hour (mph).',
      },
      {
        question: 'What is 30 knots in mph?',
        answer: `30 knots equals ${formatConversion(convert(30, 'knots', 'mph'), 4)} mph (${formatFixed(convert(30, 'knots', 'mph'), 2)} mph).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'mph-to-knots',
  },

  'knots-to-mps': {
    slug: 'knots-to-mps',
    seoTitle: 'Knots to m/s Converter (kt to m/s) — Formula & Chart',
    seoDescription:
      'Convert knots to meters per second (m/s) with exact math (knots × 1852 ÷ 3600). Free calculator, worked examples, and wind/marine speed chart.',
    h1: 'Knots to m/s Converter',
    subtitle:
      'Convert nautical knots into SI meters per second (m/s) for meteorology, oceanography, and physics.',
    introParagraphs: [
      'Marine forecasts and aviation logs report wind and vessel speeds in knots, whereas atmospheric physics, turbine engineering, and ocean current models require SI meters per second (m/s).',
      'Since 1 knot is 1,852 meters per 3,600 seconds, multiplying knots by 1852 ÷ 3600 (≈ 0.514444) converts exactly to m/s.',
    ],
    quickValues: [5, 10, 20, 30, 50, 100],
    presets: [5, 10, 20, 30, 50, 100],
    formulaDerivation:
      '1 knot = 1,852 m / 3,600 s = 463 / 900 m/s ≈ 0.514444 m/s.',
    mentalShortcut:
      'Divide knots by 2 and add ~3%. For 20 knots: 10 + 0.3 = 10.3 m/s (exact: 10.29 m/s).',
    workedExamples: [
      buildExample(
        20,
        'knots',
        'ms',
        '20 knots to m/s',
        'Brisk sea breeze converted to SI wind-turbine input units.',
        (exact4, rounded2) => [
          'Formula: m/s = knots × 1852 ÷ 3600',
          'Calculation: 20 × 1852 ÷ 3600 = 10.2889... m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
      buildExample(
        50,
        'knots',
        'ms',
        '50 knots to m/s',
        'Storm-force marine wind translated to scientific meters per second.',
        (exact4, rounded2) => [
          'Formula: m/s = knots × 1852 ÷ 3600',
          'Calculation: 50 × 1852 ÷ 3600 = 25.7222... m/s',
          `Result: ${exact4} m/s (${rounded2} m/s)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Wind Energy & Offshore Engineering',
        detail:
          'Offshore wind turbines are rated in m/s cut-in/cut-out speeds while marine weather buoys often report in knots.',
      },
      {
        title: 'Oceanography & Meteorology',
        detail:
          'Researchers align maritime ship logs (knots) with SI fluid simulation inputs (m/s).',
      },
    ],
    faqs: [
      {
        question: 'How many m/s is 1 knot?',
        answer: '1 knot is 1852 ÷ 3600 m/s, which is approximately 0.5144 m/s.',
      },
      {
        question: 'What is 10 knots in m/s?',
        answer: `10 knots equals ${formatConversion(convert(10, 'knots', 'ms'), 4)} m/s (${formatFixed(convert(10, 'knots', 'ms'), 2)} m/s).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'mps-to-knots',
  },

  'mps-to-mph': {
    slug: 'mps-to-mph',
    seoTitle: 'm/s to mph Converter — Exact Formula (÷ 0.44704) & Chart',
    seoDescription:
      'Convert meters per second (m/s) to miles per hour (mph) accurately (m/s ÷ 0.44704). Free calculator, worked examples, and reference table.',
    h1: 'm/s to mph Converter',
    subtitle:
      'Convert SI meters per second (m/s) into miles per hour (mph) using exact international unit definitions.',
    introParagraphs: [
      'Scientific measurements, telemetry logs, and weather models express speed in meters per second (m/s), while everyday US and UK drivers visualize speed in miles per hour (mph).',
      'Divide m/s by 0.44704 (or multiply by approximately 2.236936) to get mph.',
    ],
    quickValues: [1, 5, 10, 20, 30, 50],
    presets: [1, 5, 10, 20, 30, 50, 343],
    formulaDerivation:
      '1 mph = 0.44704 m/s exactly, so mph = m/s ÷ 0.44704 ≈ m/s × 2.236936.',
    mentalShortcut:
      'Double the m/s number and add a quarter of the original (× 2.25). For 20 m/s: 40 + 5 = 45 mph (exact: 44.74 mph).',
    workedExamples: [
      buildExample(
        10,
        'ms',
        'mph',
        '10 m/s to mph',
        'Elite sprint velocity translated to road-familiar mph.',
        (exact4, rounded2) => [
          'Formula: mph = m/s ÷ 0.44704',
          'Calculation: 10 ÷ 0.44704 = 22.36936... mph',
          `Result: ${exact4} mph (${rounded2} mph)`,
        ]
      ),
      buildExample(
        30,
        'ms',
        'mph',
        '30 m/s to mph',
        'Highway vehicle or severe storm wind speed.',
        (exact4, rounded2) => [
          'Formula: mph = m/s ÷ 0.44704',
          'Calculation: 30 ÷ 0.44704 = 67.10809... mph',
          `Result: ${exact4} mph (${rounded2} mph)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Weather & Wind Reporting',
        detail:
          'Converts scientific anemometer m/s readings into familiar mph wind gusts for US and UK readers.',
      },
      {
        title: 'Biomechanics & GPS Telemetry',
        detail:
          'Translates browser Geolocation or lab motion-capture speeds (m/s) into mph.',
      },
    ],
    faqs: [
      {
        question: 'How many mph is 1 m/s?',
        answer: '1 meter per second equals approximately 2.23694 miles per hour.',
      },
      {
        question: 'What is 10 m/s in mph?',
        answer: `10 m/s equals ${formatConversion(convert(10, 'ms', 'mph'), 4)} mph (${formatFixed(convert(10, 'ms', 'mph'), 2)} mph).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
      { slug: 'how-gps-speed-works', label: 'How GPS Speed Works' },
    ],
    reverseSlug: 'mph-to-mps',
  },

  'mps-to-knots': {
    slug: 'mps-to-knots',
    seoTitle: 'm/s to Knots Converter — Exact Formula & Wind Speed Chart',
    seoDescription:
      'Convert meters per second (m/s) to knots accurately (m/s × 3600 ÷ 1852). Free calculator, Beaufort wind scale context, and reference chart.',
    h1: 'm/s to Knots Converter',
    subtitle:
      'Convert SI meters per second (m/s) into nautical knots for marine weather, sailing, and oceanography.',
    introParagraphs: [
      'Meteorological models and buoy sensors often output wind and current speed in meters per second (m/s), while mariners and pilots interpret forecasts in knots.',
      'Multiply m/s by 3,600 ÷ 1,852 (approximately 1.943844) to convert to knots.',
    ],
    quickValues: [1, 5, 10, 15, 20, 30],
    presets: [1, 5, 10, 15, 20, 30],
    formulaDerivation:
      'knots = m/s × 3,600 ÷ 1,852 ≈ m/s × 1.94384449.',
    mentalShortcut:
      'Double the m/s speed and subtract about 3% (since 1.944 is just under 2). For 10 m/s: 20 − 0.6 = 19.4 knots (exact: 19.44 knots).',
    workedExamples: [
      buildExample(
        10,
        'ms',
        'knots',
        '10 m/s to knots',
        'Fresh breeze (Beaufort Force 5) wind speed in marine knots.',
        (exact4, rounded2) => [
          'Formula: knots = m/s × 3600 ÷ 1852',
          'Calculation: 10 × 3600 ÷ 1852 = 19.43844... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
      buildExample(
        20,
        'ms',
        'knots',
        '20 m/s to knots',
        'Gale-force wind reading translated for maritime routing.',
        (exact4, rounded2) => [
          'Formula: knots = m/s × 3600 ÷ 1852',
          'Calculation: 20 × 3600 ÷ 1852 = 38.87689... knots',
          `Result: ${exact4} knots (${rounded2} knots)`,
        ]
      ),
    ],
    applications: [
      {
        title: 'Sailing & Wind Forecasts',
        detail:
          'Converts numerical weather prediction model outputs (m/s) into knots used by sailors and kiteboarders.',
      },
      {
        title: 'Marine Engineering',
        detail:
          'Bridges SI hydrodynamic test data (m/s) with vessel sea-trial specifications (knots).',
      },
    ],
    faqs: [
      {
        question: 'How many knots is 1 m/s?',
        answer: '1 meter per second equals approximately 1.94384 knots.',
      },
      {
        question: 'What is 10 m/s in knots?',
        answer: `10 m/s equals ${formatConversion(convert(10, 'ms', 'knots'), 4)} knots (${formatFixed(convert(10, 'ms', 'knots'), 2)} knots).`,
      },
    ],
    relatedGuideSlugs: [
      { slug: 'what-are-knots', label: 'What Are Knots?' },
      { slug: 'speed-units-explained', label: 'Speed Units Explained' },
    ],
    reverseSlug: 'knots-to-mps',
  },
};

export function getPairSeoContent(slug: string): PairSeoContent | null {
  return PAIR_CONTENT[slug] ?? null;
}
