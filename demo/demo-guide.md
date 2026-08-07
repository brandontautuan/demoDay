# Demo Day Guide

This guide is for the presenter operating the patient monitoring simulation.

## Before the demo

1. Reset the repository to the intentionally defective starting state:

   ```bash
   npm run reset-demo
   ```

2. Verify the starting state:

   ```bash
   npm run test:boundary
   ```

   The `TEST-014 — 120 BPM is HIGH HEART-RATE ALERT` test must fail.

3. Start the monitor:

   ```bash
   npm start
   ```

4. Open `http://localhost:3000` in a web browser.

## Live workflow

1. The monitor opens with the patient in a normal state at 80 BPM.
2. Click **Boundary — 120 BPM**.
3. Point out that the monitor reads 120 BPM but the status remains **NORMAL**.
4. Open `http://localhost:3000/app/requirements-viewer.html` and show **REQ-014**:
   "The system shall generate a HIGH heart-rate alert when the measured heart
   rate is greater than or equal to 120 BPM."
5. Contrast the requirement with the behavior: 120 BPM is required to trigger a
   HIGH alert, but it does not.
6. (Later, an external coding agent repairs the bug.)
7. Refresh the monitor and click **Boundary — 120 BPM** again.
8. The status now correctly displays **HIGH HEART-RATE ALERT**.

## Demo presets

| Preset               | Heart rate | SpO₂ | Temperature | Expected status (starting)   |
|----------------------|------------|------|-------------|------------------------------|
| Normal Patient       | 80         | 98   | 98.6        | NORMAL                       |
| Boundary Condition   | 120        | 98   | 98.6        | NORMAL (defective)           |
| High Heart Rate      | 130        | 98   | 98.6        | HIGH HEART-RATE ALERT        |
| Low Oxygen           | 80         | 85   | 98.6        | LOW OXYGEN ALERT             |

## Reset after rehearsal

Always run `npm run reset-demo` after rehearsing or after the bug has been
repaired. This restores the intentionally defective implementation so the next
demo starts from the correct state.

## Troubleshooting

- **Port already in use:** start the server on a different port:
  `PORT=3001 npm start`
- **Tests pass unexpectedly:** run `npm run reset-demo` and try again.
