import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  convertSpeed,
  formatDistance,
  formatDuration,
  getMaxSpeedForUnit,
  getUnitLabel,
  haversineDistance,
  isRealisticSpeed,
  isStationary,
  smoothSpeed,
} from '../gps-engine';

describe('gps-engine calculations', () => {
  it('converts m/s accurately to all speedometer units', () => {
    assert.equal(convertSpeed(10, 'ms'), 10);
    assert.equal(convertSpeed(10, 'kmh'), 36);
    assert.ok(Math.abs(convertSpeed(0.44704, 'mph') - 1) < 1e-12);
    assert.ok(Math.abs(convertSpeed(1852 / 3600, 'knots') - 1) < 1e-12);
  });

  it('computes realistic Haversine distances and validates thresholds', () => {
    assert.equal(haversineDistance(0, 0, 0, 0), 0);
    const oneDegreeLatMeters = haversineDistance(0, 0, 1, 0);
    assert.ok(oneDegreeLatMeters > 110000 && oneDegreeLatMeters < 112000);

    assert.equal(isStationary(0.1), true);
    assert.equal(isStationary(1), false);
    assert.equal(isRealisticSpeed(30), true);
    assert.equal(isRealisticSpeed(-1), false);
    assert.equal(isRealisticSpeed(150), false);
  });

  it('smooths speed and formats duration/distance consistently', () => {
    assert.equal(smoothSpeed(10, 0, 0.3), 10);
    assert.ok(Math.abs(smoothSpeed(20, 10, 0.3) - 13) < 1e-12);
    assert.equal(formatDuration(65000), '1:05');
    assert.equal(formatDuration(3661000), '1:01:01');
    assert.deepEqual(formatDistance(450), { value: '450', unit: 'm' });
    assert.deepEqual(formatDistance(1550), { value: '1.55', unit: 'km' });
    assert.equal(getUnitLabel('kmh'), 'km/h');
    assert.equal(getMaxSpeedForUnit('kmh'), 260);
  });
});
