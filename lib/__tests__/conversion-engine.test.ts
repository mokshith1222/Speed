import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  CONVERSION_PAIRS,
  UNITS,
  convert,
  formatConversion,
  formatFixed,
  generateConversionTable,
  getCommonValues,
  getFormula,
  parseSpeedInput,
  type ConversionUnit,
} from '../conversion-engine';

describe('conversion-engine exact math and Search Console benchmarks', () => {
  it('accurately converts required km/h (kph) to mph Search Console values', () => {
    const cases: Array<{ kph: number; expected2: string; expected4: string }> = [
      { kph: 32, expected2: '19.88', expected4: '19.8839' },
      { kph: 150, expected2: '93.21', expected4: '93.2057' },
      { kph: 250, expected2: '155.34', expected4: '155.3428' },
      { kph: 30, expected2: '18.64', expected4: '18.6411' },
      { kph: 18, expected2: '11.18', expected4: '11.1847' },
      { kph: 20, expected2: '12.43', expected4: '12.4274' },
    ];

    for (const { kph, expected2, expected4 } of cases) {
      const result = convert(kph, 'kmh', 'mph');
      const independent = kph / 1.609344;
      assert.ok(
        Math.abs(result - independent) < 1e-9,
        `${kph} kph -> mph mismatch: got ${result}, expected ${independent}`
      );
      assert.equal(formatFixed(result, 2), expected2);
      assert.equal(formatConversion(result, 4), expected4);
    }
  });

  it('accurately converts required mph to km/h (kph) Search Console values', () => {
    const cases: Array<{ mph: number; expected2: string; expected4: string; exact: number }> = [
      { mph: 10, expected2: '16.09', expected4: '16.0934', exact: 16.09344 },
      { mph: 20, expected2: '32.19', expected4: '32.1869', exact: 32.18688 },
      { mph: 45, expected2: '72.42', expected4: '72.4205', exact: 72.42048 },
      { mph: 60, expected2: '96.56', expected4: '96.5606', exact: 96.56064 },
    ];

    for (const { mph, expected2, expected4, exact } of cases) {
      const result = convert(mph, 'mph', 'kmh');
      assert.ok(
        Math.abs(result - exact) < 1e-9,
        `${mph} mph -> kph mismatch: got ${result}, expected ${exact}`
      );
      assert.equal(formatFixed(result, 2), expected2);
      assert.equal(formatConversion(result, 4), expected4);
    }
  });

  it('eliminates truncated knot conversion drift (1 knot = 1.852 km/h exact)', () => {
    assert.equal(convert(1, 'knots', 'kmh'), 1.852);
    assert.equal(convert(100, 'knots', 'kmh'), 185.2);
    assert.equal(convert(500, 'knots', 'kmh'), 926);
    assert.equal(formatConversion(convert(100, 'knots', 'kmh'), 4), '185.2');
    assert.equal(formatConversion(convert(500, 'knots', 'kmh'), 4), '926');
  });

  it('handles m/s exact SI conversions', () => {
    assert.equal(convert(1, 'ms', 'kmh'), 3.6);
    assert.equal(convert(10, 'ms', 'kmh'), 36);
    assert.equal(convert(3.6, 'kmh', 'ms'), 1);
    assert.equal(convert(36, 'kmh', 'ms'), 10);
    assert.equal(convert(1, 'mph', 'ms'), 0.44704);
  });

  it('handles zero, negative zero, identity, decimal, and large values cleanly', () => {
    const units: ConversionUnit[] = ['kmh', 'mph', 'knots', 'ms'];
    for (const from of units) {
      for (const to of units) {
        assert.equal(Object.is(convert(0, from, to), 0), true);
        assert.equal(Object.is(convert(-0, from, to), 0), true);
        assert.equal(formatConversion(convert(0, from, to), 4), '0');
        assert.equal(formatFixed(convert(0, from, to), 2), '0.00');
      }
      assert.equal(convert(123.456, from, from), 123.456);
    }

    // Decimal test
    const decimalResult = convert(12.5, 'kmh', 'mph');
    assert.ok(Math.abs(decimalResult - 12.5 / 1.609344) < 1e-9);
    assert.equal(formatConversion(decimalResult, 4), '7.7671');

    // Large value test (speed of light ~ 1,079,252,848.8 km/h)
    const largeKmh = 1079252848.8;
    const largeMph = convert(largeKmh, 'kmh', 'mph');
    assert.ok(Math.abs(largeMph - largeKmh / 1.609344) < 1);
    assert.ok(Number.isFinite(largeMph));
  });

  it('satisfies round-trip reversibility across all 12 conversion pairs', () => {
    const sampleValues = [0, 0.25, 1, 18, 32, 100, 150, 250, 10000];
    for (const pair of CONVERSION_PAIRS) {
      for (const value of sampleValues) {
        const forward = convert(value, pair.from, pair.to);
        const back = convert(forward, pair.to, pair.from);
        const tolerance = value === 0 ? 1e-12 : Math.max(1e-9, value * 1e-9);
        assert.ok(
          Math.abs(back - value) <= tolerance,
          `Round-trip failed for ${value} ${pair.from} -> ${pair.to}: got ${back}`
        );
      }
    }
  });

  it('keeps table rows and quick values consistent with convert()', () => {
    const kmhCommon = getCommonValues('kmh', 'mph');
    for (const v of [18, 20, 30, 32, 150, 250]) {
      assert.ok(kmhCommon.includes(v), `kmh-mph table missing ${v}`);
    }

    const mphCommon = getCommonValues('mph', 'kmh');
    for (const v of [10, 20, 30, 45, 60]) {
      assert.ok(mphCommon.includes(v), `mph-kmh table missing ${v}`);
    }

    const table = generateConversionTable('kmh', 'mph', kmhCommon);
    for (const row of table) {
      const converted = convert(row.from, 'kmh', 'mph');
      assert.equal(row.to, Number.parseFloat(converted.toFixed(4)));
      assert.equal(row.rounded2, formatFixed(converted, 2));
    }
  });

  it('validates normal, zero, decimal, large, empty, and invalid inputs via parseSpeedInput()', () => {
    assert.deepEqual(parseSpeedInput('100'), { valid: true, value: 100, isEmpty: false });
    assert.deepEqual(parseSpeedInput('0'), { valid: true, value: 0, isEmpty: false });
    assert.deepEqual(parseSpeedInput('-0'), { valid: true, value: 0, isEmpty: false });
    assert.deepEqual(parseSpeedInput(' 32.75 '), { valid: true, value: 32.75, isEmpty: false });
    assert.deepEqual(parseSpeedInput('.5'), { valid: true, value: 0.5, isEmpty: false });
    assert.deepEqual(parseSpeedInput('1000000'), { valid: true, value: 1000000, isEmpty: false });

    const empty = parseSpeedInput('   ');
    assert.equal(empty.valid, false);
    assert.equal(empty.isEmpty, true);
    assert.equal(empty.error, undefined);

    for (const bad of ['-1', '-0.5', 'abc', '12abc', '0x10', 'NaN', 'Infinity', '1e999', '--5']) {
      const res = parseSpeedInput(bad);
      assert.equal(res.valid, false, `Expected invalid for "${bad}"`);
      assert.equal(res.isEmpty, false);
      assert.ok(typeof res.error === 'string' && res.error.length > 0);
    }
  });

  it('returns NaN / placeholder cleanly for non-finite numbers passed directly to convert/format', () => {
    assert.ok(Number.isNaN(convert(NaN, 'kmh', 'mph')));
    assert.ok(Number.isNaN(convert(Infinity, 'kmh', 'mph')));
    assert.equal(formatConversion(NaN), '—');
    assert.equal(formatFixed(Infinity), '—');
  });

  it('exposes complete metadata and formulas for all 12 pairs and 4 units', () => {
    assert.equal(Object.keys(UNITS).length, 4);
    assert.equal(CONVERSION_PAIRS.length, 12);
    for (const pair of CONVERSION_PAIRS) {
      const formula = getFormula(pair.from, pair.to);
      assert.ok(formula.length > 5);
    }
  });
});
