# Time Series Forecasting Dashboard

![Time Series Forecasting Dashboard Preview](./assets/preview.svg)

> **Data Science (MINOR PROJECT 15)** · Part of the [BHOWMAVERSE](https://github.com/bhowmay-tech/bhowmaverse) Project Ecosystem by **Gagan Sai Sarva Bhowma**.

## Problem Statement

Raw KPI time series fluctuate noisily, making it hard to separate genuine trends from anomalies and project ahead.

## Solution

Runs real statistical forecasting (Simple Moving Average, Holt Double Exponential Smoothing with level+trend, Linear Regression trendline), z-score outlier flags, and RMSE/MAPE error metrics with an interactive SVG chart.

## Key Features

- Holt double exponential smoothing multi-step forecast
- SMA / Linear trend comparison & RMSE/MAPE accuracy
- Automatic z-score anomaly detection markers
- Accepts custom comma-separated series input
- Crisp responsive inline SVG visualization

## Architecture

```mermaid
flowchart LR
  UI["Interactive Web UI (HTML/CSS/JS)"] --> API["Node.js REST API (server.mjs)"]
  API --> ENGINE["Core Engine (src/engine.mjs)"]
  ENGINE --> DEMO["Deterministic Local Demo / Algorithmic Mode"]
  ENGINE -. Optional env key .-> EXT["External AI API (Optional)"]
```

See [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) for module responsibilities and extension points.

## Tech Stack

- **Node.js**
- **Time Series Math**
- **Holt Smoothing**
- **SVG Charts**
- **REST API**

## Getting Started

### Prerequisites
- Node.js **18+** (zero external npm install required — runs natively using Node built-ins)

### Installation & Run

```bash
git clone https://github.com/bhowmay-tech/time-series-forecasting-dashboard.git
cd time-series-forecasting-dashboard
cp .env.example .env   # optional — demo/algorithmic mode works out of the box
npm start
```

Open **http://localhost:4115** in your browser.

### Run Automated Tests

```bash
npm test
```

## Environment Variables (Optional)

| Variable | Description | Default |
|---|---|---|
| `PORT` | HTTP server port | `4115` |
| `AI_API_KEY` | Optional external AI API key for enhanced synthesis | _(not set — local engine active)_ |

> Never commit `.env` files or API keys.

## License

MIT License — see [LICENSE](./LICENSE).
