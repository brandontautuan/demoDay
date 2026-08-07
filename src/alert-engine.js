/**
 * Alert engine for the patient monitoring simulation.
 *
 * This module evaluates simulated vital signs and produces alerts according to
 * the software requirements. It is intentionally separated from the UI so that
 * the logic can be tested and reviewed independently.
 */

/**
 * Evaluate heart rate and return a HIGH heart-rate alert if appropriate.
 *
 * Requirement: REQ-014 — High Heart Rate Alert
 * The system shall generate a HIGH heart-rate alert when the measured heart
 * rate is greater than or equal to 120 BPM.
 */
export function evaluateHeartRate(heartRateBpm) {
  // DEMO DEFECT: the comparison should be >= 120 per REQ-014.
  // The starting implementation uses > 120, so 120 BPM incorrectly stays NORMAL.
  if (heartRateBpm > 120) {
    return {
      level: 'HIGH',
      type: 'HIGH_HEART_RATE',
      message: 'HIGH HEART-RATE ALERT',
    };
  }
  return null;
}

/**
 * Evaluate oxygen saturation and return a LOW oxygen alert if appropriate.
 *
 * Requirement: REQ-011 — Low Oxygen Alert
 */
export function evaluateOxygenSaturation(spo2Percent) {
  if (spo2Percent < 90) {
    return {
      level: 'HIGH',
      type: 'LOW_OXYGEN',
      message: 'LOW OXYGEN ALERT',
    };
  }
  return null;
}

/**
 * Evaluate temperature and return a HIGH temperature alert if appropriate.
 *
 * Requirement: REQ-012 — High Temperature Alert
 */
export function evaluateTemperature(tempFahrenheit) {
  if (tempFahrenheit >= 100.4) {
    return {
      level: 'HIGH',
      type: 'HIGH_TEMPERATURE',
      message: 'HIGH TEMPERATURE ALERT',
    };
  }
  return null;
}

/**
 * Evaluate a complete set of simulated vitals and return the overall status.
 *
 * @param {number} heartRateBpm
 * @param {number} spo2Percent
 * @param {number} tempFahrenheit
 * @returns {{status: string, alerts: Array<object>}}
 */
export function evaluateVitals(heartRateBpm, spo2Percent, tempFahrenheit) {
  const alerts = [
    evaluateHeartRate(heartRateBpm),
    evaluateOxygenSaturation(spo2Percent),
    evaluateTemperature(tempFahrenheit),
  ].filter(Boolean);

  if (alerts.length === 0) {
    return { status: 'NORMAL', alerts: [] };
  }

  // Surface the highest-severity alert message as the current status.
  const highAlerts = alerts.filter((a) => a.level === 'HIGH');
  if (highAlerts.length > 0) {
    return { status: highAlerts[0].message, alerts };
  }

  return { status: alerts[0].message, alerts };
}
