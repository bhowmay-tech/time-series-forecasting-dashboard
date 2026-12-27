export const SAMPLE_SERIES = [120,128,135,131,142,150,148,162,170,168,185,192,240,198,205,214,221,229];
export function forecast(values, horizon = 6, alpha = 0.45, beta = 0.25) {
  const y = (Array.isArray(values) ? values : String(values || '').split(/[\s,]+/)).map(Number).filter((n) => Number.isFinite(n));
  if (y.length < 4) throw new Error('At least 4 numeric points required');
  // Holt Double Exponential Smoothing
  let level = y[0], trend = y[1] - y[0];
  const fitted = [y[0]];
  for (let i = 1; i < y.length; i++) {
    const prevLevel = level;
    level = alpha * y[i] + (1 - alpha) * (level + trend);
    trend = beta * (level - prevLevel) + (1 - beta) * trend;
    fitted.push(Number((prevLevel + trend).toFixed(2)));
  }
  const future = Array.from({ length: horizon }, (_, h) => Number((level + (h + 1) * trend).toFixed(2)));
  // Backtest error
  let sqErr = 0, ape = 0;
  for (let i = 1; i < y.length; i++) { const e = y[i] - fitted[i]; sqErr += e * e; ape += Math.abs(e / Math.max(1e-6, Math.abs(y[i]))); }
  const rmse = Number(Math.sqrt(sqErr / (y.length - 1)).toFixed(2));
  const mape = Number(((ape / (y.length - 1)) * 100).toFixed(2));
  // Z-score anomalies on detrended forecast residuals (accurate for trending series!)
  const residuals = y.map((v, i) => v - fitted[i]);
  const rMean = residuals.reduce((a, b) => a + b, 0) / residuals.length;
  const rStd = Math.sqrt(residuals.reduce((a, b) => a + (b - rMean) ** 2, 0) / residuals.length) || 1;
  const anomalies = y.map((v, i) => ({ index: i, value: v, z: Number(((residuals[i] - rMean) / rStd).toFixed(2)) })).filter((p) => Math.abs(p.z) >= 1.8);
  return { actual: y, fitted, forecast: future, rmse, mape, anomalies, trendSlope: Number(trend.toFixed(2)) };
}