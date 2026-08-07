/**
 * Patient monitor UI controller.
 *
 * All patient data is simulated and deterministic. This module reads vital
 * values from the controls, evaluates them through the alert engine, and
 * updates the dashboard.
 */

import { evaluateVitals } from '../src/alert-engine.js';
import { PRESETS, createPatientSnapshot } from '../src/vitals.js';

const elements = {
  heartRateSlider: document.getElementById('heartRateSlider'),
  heartRateOutput: document.getElementById('heartRateOutput'),
  heartRateValue: document.getElementById('heartRateValue'),
  heartRateCard: document.getElementById('heartRateCard'),
  spo2Value: document.getElementById('spo2Value'),
  temperatureValue: document.getElementById('temperatureValue'),
  statusPanel: document.getElementById('statusPanel'),
  statusValue: document.getElementById('statusValue'),
  lastUpdated: document.getElementById('lastUpdated'),
  ecgPath: document.getElementById('ecgPath'),
};

let currentVitals = {
  heartRate: 80,
  spo2: 98,
  temperature: 98.6,
};

function formatStatusText(status) {
  if (status === 'HIGH HEART-RATE ALERT') return 'HIGH HEART-RATE ALERT';
  if (status === 'LOW OXYGEN ALERT') return 'LOW OXYGEN ALERT';
  if (status === 'HIGH TEMPERATURE ALERT') return 'HIGH TEMPERATURE ALERT';
  return status;
}

function updateDashboard(animate = true) {
  const evaluation = evaluateVitals(
    currentVitals.heartRate,
    currentVitals.spo2,
    currentVitals.temperature
  );

  const statusText = formatStatusText(evaluation.status);
  const isAlert = evaluation.alerts.length > 0;

  // Update numeric displays
  elements.heartRateValue.textContent = currentVitals.heartRate;
  elements.heartRateOutput.textContent = `${currentVitals.heartRate} BPM`;
  elements.heartRateSlider.value = currentVitals.heartRate;
  elements.spo2Value.textContent = currentVitals.spo2;
  elements.temperatureValue.textContent = currentVitals.temperature.toFixed(1);

  // Update status panel
  elements.statusValue.textContent = statusText;
  elements.statusPanel.setAttribute('data-status', isAlert ? 'alert' : 'normal');

  // Highlight heart-rate card when it contributes to an alert
  const heartAlert = evaluation.alerts.find((a) => a.type === 'HIGH_HEART_RATE');
  elements.heartRateCard.classList.toggle('alert', Boolean(heartAlert));

  // Timestamp
  const snapshot = createPatientSnapshot(currentVitals);
  elements.lastUpdated.textContent = new Date(snapshot.timestamp).toLocaleTimeString();

  // Waveform
  renderWaveform(currentVitals.heartRate, isAlert && Boolean(heartAlert));

  if (animate) {
    elements.heartRateValue.animate(
      [{ transform: 'scale(1.02)' }, { transform: 'scale(1)' }],
      { duration: 150 }
    );
  }
}

function renderWaveform(heartRate, isHeartAlert) {
  // A deterministic, stylized ECG-like waveform. The shape does not affect
  // alert logic; it is purely visual.
  const width = 300;
  const height = 60;
  const midY = height / 2;
  const beats = Math.max(2, Math.round(heartRate / 40));
  const period = width / beats;

  let path = `M0,${midY} `;
  for (let i = 0; i < beats; i++) {
    const xBase = i * period;
    const p1 = xBase + period * 0.2;
    const p2 = xBase + period * 0.4;
    const p3 = xBase + period * 0.5;
    const p4 = xBase + period * 0.6;
    const p5 = xBase + period * 0.8;

    const amplitude = isHeartAlert ? 22 : 14;
    path += `L${p1.toFixed(1)},${midY} `;
    path += `L${(p1 + 4).toFixed(1)},${midY - amplitude * 0.3} `;
    path += `L${p2.toFixed(1)},${midY + amplitude} `;
    path += `L${p3.toFixed(1)},${midY - amplitude} `;
    path += `L${p4.toFixed(1)},${midY + amplitude * 0.4} `;
    path += `L${p5.toFixed(1)},${midY} `;
    path += `L${(xBase + period).toFixed(1)},${midY} `;
  }

  elements.ecgPath.setAttribute('d', path);
}

function applyPreset(presetKey) {
  const preset = PRESETS[presetKey];
  if (!preset) return;
  currentVitals = {
    heartRate: preset.heartRate,
    spo2: preset.spo2,
    temperature: preset.temperature,
  };
  updateDashboard();
}

function setupEventListeners() {
  elements.heartRateSlider.addEventListener('input', (event) => {
    currentVitals.heartRate = parseInt(event.target.value, 10);
    updateDashboard(false);
  });

  document.querySelectorAll('[data-preset]').forEach((button) => {
    button.addEventListener('click', () => applyPreset(button.dataset.preset));
  });

  document.getElementById('resetButton').addEventListener('click', () => {
    applyPreset('NORMAL_PATIENT');
  });
}

function init() {
  setupEventListeners();
  applyPreset('NORMAL_PATIENT');
}

init();
