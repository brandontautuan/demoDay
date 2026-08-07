/**
 * Automated tests for the alert engine.
 *
 * These tests verify that alerts are generated according to the software
 * requirements. In the starting Demo Day state, the TEST-014 boundary test
 * intentionally fails because of the off-by-one defect in evaluateHeartRate.
 */

import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  evaluateVitals,
  evaluateHeartRate,
  evaluateOxygenSaturation,
  evaluateTemperature,
} from '../src/alert-engine.js';

describe('TEST-011 — Low Oxygen Alert', () => {
  it('returns LOW OXYGEN ALERT when SpO2 is below 90%', () => {
    const result = evaluateVitals(80, 85, 98.6);
    assert.equal(result.status, 'LOW OXYGEN ALERT');
  });

  it('returns NORMAL when SpO2 is 90% or above', () => {
    assert.equal(evaluateVitals(80, 90, 98.6).status, 'NORMAL');
  });
});

describe('TEST-012 — High Temperature Alert', () => {
  it('returns HIGH TEMPERATURE ALERT at exactly 100.4°F', () => {
    const result = evaluateVitals(80, 98, 100.4);
    assert.equal(result.status, 'HIGH TEMPERATURE ALERT');
  });

  it('returns NORMAL below 100.4°F', () => {
    assert.equal(evaluateVitals(80, 98, 100.3).status, 'NORMAL');
  });
});

describe('TEST-014 — High Heart Rate boundary condition', () => {
  it('80 BPM is NORMAL', () => {
    assert.equal(evaluateVitals(80, 98, 98.6).status, 'NORMAL');
  });

  it('119 BPM is NORMAL', () => {
    assert.equal(evaluateVitals(119, 98, 98.6).status, 'NORMAL');
  });

  // This test intentionally fails in the starting Demo Day state.
  // REQ-014 requires >= 120 BPM to trigger a HIGH alert, but the initial
  // implementation uses > 120.
  it('120 BPM is HIGH HEART-RATE ALERT', () => {
    const result = evaluateVitals(120, 98, 98.6);
    assert.equal(result.status, 'HIGH HEART-RATE ALERT');
  });

  it('121 BPM is HIGH HEART-RATE ALERT', () => {
    assert.equal(evaluateVitals(121, 98, 98.6).status, 'HIGH HEART-RATE ALERT');
  });
});

describe('Unit-level alert helpers', () => {
  it('evaluateHeartRate returns null at exactly 120 BPM in the defective state', () => {
    assert.equal(evaluateHeartRate(120), null);
  });

  it('evaluateHeartRate returns HIGH at 121 BPM', () => {
    const alert = evaluateHeartRate(121);
    assert.ok(alert);
    assert.equal(alert.message, 'HIGH HEART-RATE ALERT');
  });

  it('evaluateOxygenSaturation returns HIGH below 90%', () => {
    const alert = evaluateOxygenSaturation(89);
    assert.ok(alert);
    assert.equal(alert.message, 'LOW OXYGEN ALERT');
  });

  it('evaluateTemperature returns HIGH at or above 100.4°F', () => {
    const alert = evaluateTemperature(100.4);
    assert.ok(alert);
    assert.equal(alert.message, 'HIGH TEMPERATURE ALERT');
  });
});
