/**
 * Simulated patient data and preset scenarios.
 *
 * All values are fictional and deterministic. No real patient data is used.
 */

export const PRESETS = {
  NORMAL_PATIENT: {
    id: 'NORMAL_PATIENT',
    label: 'Normal Patient',
    heartRate: 80,
    spo2: 98,
    temperature: 98.6,
    expectedStatus: 'NORMAL',
  },
  BOUNDARY_CONDITION: {
    id: 'BOUNDARY_CONDITION',
    label: 'Boundary Condition',
    heartRate: 120,
    spo2: 98,
    temperature: 98.6,
    expectedStatusAfterRepair: 'HIGH HEART-RATE ALERT',
  },
  HIGH_HEART_RATE: {
    id: 'HIGH_HEART_RATE',
    label: 'High Heart Rate',
    heartRate: 130,
    spo2: 98,
    temperature: 98.6,
    expectedStatus: 'HIGH HEART-RATE ALERT',
  },
  LOW_OXYGEN: {
    id: 'LOW_OXYGEN',
    label: 'Low Oxygen',
    heartRate: 80,
    spo2: 85,
    temperature: 98.6,
    expectedStatus: 'LOW OXYGEN ALERT',
  },
};

export function createPatientSnapshot({ heartRate, spo2, temperature }) {
  return {
    heartRate,
    spo2,
    temperature,
    timestamp: new Date().toISOString(),
  };
}
