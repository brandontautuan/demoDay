# Patient Monitoring Simulation

> **Patient Monitoring Simulation — Not for Clinical Use**
>
> This repository contains a fictional, deterministic software simulation for demonstration and educational purposes only. It is not a medical device, has not been clinically validated, and makes no regulatory claims.

A small, self-contained patient vital-sign monitoring application used to demonstrate how a subtle boundary-condition bug in safety-relevant software can be discovered, traced to requirements and risks, and repaired.

## What it simulates

The monitor displays a fictional patient's:

- Heart rate (BPM)
- Oxygen saturation (SpO₂ %)
- Temperature (°F)
- Overall patient status
- Active alerts

All values are simulated and fully deterministic. No real patient data, sensors, wearables, Bluetooth, cameras, microphones, medical hardware, or external medical APIs are used.

## Repository layout

```
.
├── app/                    # Web-based patient monitor
├── demo/                   # Demo instructions and reset artifacts
├── requirements/           # Software requirements
├── risks/                  # Hazard and risk records
├── scripts/                # Local development helpers
├── src/                    # Application and alert logic
├── tests/                  # Automated tests
├── package.json
├── README.md
└── reset-demo.sh
```

## Quick start

Requires Node.js 18 or newer.

```bash
# Install dependencies (none required for runtime; tests use Node's built-in runner)
npm install

# Run the patient monitor
npm start
```

Then open `http://localhost:3000` in a web browser.

## Running tests

```bash
# Full test suite
npm test

# Focused regression test for the heart-rate boundary condition
npm run test:boundary
```

## The Demo Day scenario

The central scenario is a boundary-condition defect in the high-heart-rate alert.

- **REQ-014 — High Heart Rate Alert** requires a `HIGH` alert when the measured heart rate is **greater than or equal to 120 BPM**.
- Because of an off-by-one error, the starting implementation triggers the alert only when the heart rate is **strictly greater than 120 BPM**.
- At exactly **120 BPM**, the monitor incorrectly remains `NORMAL`.

This makes the bug immediately visible:

| Heart rate | Expected status (REQ-014) | Starting (defective) status |
|------------|---------------------------|-----------------------------|
| 80 BPM     | NORMAL                    | NORMAL                      |
| 119 BPM    | NORMAL                    | NORMAL                      |
| 120 BPM    | HIGH HEART-RATE ALERT     | NORMAL (bug)                |
| 121 BPM    | HIGH HEART-RATE ALERT     | HIGH HEART-RATE ALERT       |

## Resetting the demo

After each rehearsal or repair, return the repository to the intentionally defective starting state with:

```bash
npm run reset-demo
```

Then verify the starting state:

```bash
npm run test:boundary
```

The test `TEST-014 — 120 BPM is HIGH HEART-RATE ALERT` should fail, confirming the demo is back in the starting state.

## Verifying the starting state

1. Start the application: `npm start`
2. Open `http://localhost:3000`
3. Click the **Boundary (120 BPM)** preset.
4. The monitor shows **120 BPM** but the status remains **NORMAL**, even though REQ-014 requires a HIGH alert.
5. Run `npm run test:boundary` — the boundary test fails for the same reason.

## Requirements and risks

- Requirements: [`requirements/requirements.yaml`](requirements/requirements.yaml)
- Hazards and risks: [`risks/risks.yaml`](risks/risks.yaml)
- In-app viewers: `http://localhost:3000/app/requirements-viewer.html` and `http://localhost:3000/app/risks-viewer.html`

## License

MIT — for demonstration purposes only. Not for clinical use.
