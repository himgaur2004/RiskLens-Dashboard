/* ============================================================
   CHART RENDERER — Canvas-based charts (Line, Bar, Area)
   Animated transitions, threshold bands, responsive
   ============================================================ */

export class ChartRenderer {
  static renderAll() {
    document.querySelectorAll('[data-chart]').forEach(container => {
      const type = container.dataset.chart;
      const dataStr = container.dataset.chartData;
      if (!dataStr) return;

      const data = JSON.parse(dataStr);

      switch (type) {
        case 'line':    ChartRenderer.drawLine(container, data); break;
        case 'area':    ChartRenderer.drawArea(container, data); break;
        case 'bar':     ChartRenderer.drawBarChart(container, data); break;
        case 'histogram': ChartRenderer.drawHistogram(container, data); break;
        default: break;
      }
    });
  }

  static drawLine(container, config) {
    let canvas = container.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      container.appendChild(canvas);
    }

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const w = rect.width || 400;
    const h = rect.height || 200;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const data = config.data || [];
    if (data.length < 2) return;

    const padding = { top: 20, right: 20, bottom: 30, left: 55 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    const min = config.min ?? Math.min(...data) * 0.95;
    const max = config.max ?? Math.max(...data) * 1.05;
    const range = max - min || 1;

    // Grid lines
    ctx.strokeStyle = 'rgba(148, 168, 204, 0.08)';
    ctx.lineWidth = 1;
    const gridLines = 4;
    for (let i = 0; i <= gridLines; i++) {
      const y = padding.top + (i / gridLines) * chartH;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();

      // Y-axis labels
      const val = max - (i / gridLines) * range;
      ctx.fillStyle = 'rgba(148, 168, 204, 0.5)';
      ctx.font = '10px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(formatChartValue(val, config.format), padding.left - 8, y + 3);
    }

    // Threshold band
    if (config.threshold) {
      const threshY = padding.top + ((max - config.threshold) / range) * chartH;
      ctx.fillStyle = 'rgba(239, 68, 68, 0.06)';
      ctx.fillRect(padding.left, padding.top, chartW, threshY - padding.top);
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.3)';
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(padding.left, threshY);
      ctx.lineTo(w - padding.right, threshY);
      ctx.stroke();
      ctx.setLineDash([]);

      // Threshold label
      ctx.fillStyle = 'rgba(239, 68, 68, 0.6)';
      ctx.font = '10px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText('Limit', w - padding.right - 28, threshY - 4);
    }

    // Area gradient fill
    const color = config.color || '#3b82f6';
    ctx.beginPath();
    ctx.moveTo(padding.left, padding.top + chartH);
    data.forEach((val, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartW;
      const y = padding.top + ((max - val) / range) * chartH;
      ctx.lineTo(x, y);
    });
    ctx.lineTo(padding.left + chartW, padding.top + chartH);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
    gradient.addColorStop(0, hexToRGBA(color, 0.15));
    gradient.addColorStop(1, hexToRGBA(color, 0.01));
    ctx.fillStyle = gradient;
    ctx.fill();

    // Line
    ctx.beginPath();
    data.forEach((val, i) => {
      const x = padding.left + (i / (data.length - 1)) * chartW;
      const y = padding.top + ((max - val) / range) * chartH;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Latest point
    const lastX = padding.left + chartW;
    const lastY = padding.top + ((max - data[data.length - 1]) / range) * chartH;
    ctx.beginPath();
    ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lastX, lastY, 7, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRGBA(color, 0.3);
    ctx.lineWidth = 2;
    ctx.stroke();

    // X-axis labels
    const labels = config.labels || [];
    ctx.fillStyle = 'rgba(148, 168, 204, 0.5)';
    ctx.font = '10px "Inter", sans-serif';
    ctx.textAlign = 'center';
    const labelCount = Math.min(6, labels.length);
    for (let i = 0; i < labelCount; i++) {
      const idx = Math.floor((i / (labelCount - 1)) * (labels.length - 1));
      const x = padding.left + (idx / (labels.length - 1)) * chartW;
      ctx.fillText(labels[idx] || '', x, h - 8);
    }
  }

  static drawArea(container, config) {
    // Inverted area chart for drawdown
    ChartRenderer.drawLine(container, { ...config, inverted: true });
  }

  static drawBarChart(container, config) {
    let canvas = container.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      container.appendChild(canvas);
    }

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const w = rect.width || 400;
    const h = rect.height || 200;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const data = config.data || [];
    if (!data.length) return;

    const padding = { top: 15, right: 20, bottom: 25, left: 10 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;
    const barHeight = Math.min(28, (chartH / data.length) - 6);
    const maxVal = Math.max(...data.map(d => d.value));

    data.forEach((item, i) => {
      const y = padding.top + i * (barHeight + 6);
      const barW = (item.value / maxVal) * chartW * 0.7;

      // Bar
      const radius = 4;
      ctx.beginPath();
      ctx.roundRect(padding.left, y, barW, barHeight, [radius, radius, radius, radius]);
      ctx.fillStyle = item.color || '#3b82f6';
      ctx.fill();

      // Label
      ctx.fillStyle = 'rgba(228, 232, 241, 0.8)';
      ctx.font = '11px "Inter", sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(item.label || '', padding.left + barW + 8, y + barHeight / 2 + 4);

      // Value
      ctx.fillStyle = 'rgba(148, 168, 204, 0.6)';
      ctx.font = '11px "JetBrains Mono", monospace';
      ctx.textAlign = 'right';
      ctx.fillText(formatChartValue(item.value, config.format), w - padding.right, y + barHeight / 2 + 4);
    });
  }

  static drawHistogram(container, config) {
    let canvas = container.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      container.appendChild(canvas);
    }

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const w = rect.width || 400;
    const h = rect.height || 200;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = '100%';
    canvas.style.height = '100%';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const data = config.data || [];
    if (!data.length) return;

    const padding = { top: 15, right: 20, bottom: 30, left: 50 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;
    const barW = (chartW / data.length) - 2;
    const maxVal = Math.max(...data);

    // Grid
    ctx.strokeStyle = 'rgba(148, 168, 204, 0.06)';
    for (let i = 0; i <= 4; i++) {
      const y = padding.top + (i / 4) * chartH;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();
    }

    data.forEach((val, i) => {
      const x = padding.left + i * (barW + 2);
      const barH = (val / maxVal) * chartH;
      const y = padding.top + chartH - barH;

      ctx.beginPath();
      ctx.roundRect(x, y, barW, barH, [2, 2, 0, 0]);
      ctx.fillStyle = val > (config.varMarker || 0) ? 'rgba(239, 68, 68, 0.5)' : 'rgba(59, 130, 246, 0.5)';
      ctx.fill();
    });

    // VaR marker line
    if (config.varMarkerIndex !== undefined) {
      const markerX = padding.left + config.varMarkerIndex * (barW + 2) + barW / 2;
      ctx.strokeStyle = 'rgba(239, 68, 68, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(markerX, padding.top);
      ctx.lineTo(markerX, padding.top + chartH);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = 'rgba(239, 68, 68, 0.7)';
      ctx.font = '10px "Inter", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('VaR (95%)', markerX, padding.top - 4);
    }
  }
}

function formatChartValue(val, format) {
  if (format === 'currency-m') return '$' + (val / 1000000).toFixed(1) + 'M';
  if (format === 'currency-k') return '$' + (val / 1000).toFixed(0) + 'K';
  if (format === 'pct') return (val * 100).toFixed(0) + '%';
  if (Math.abs(val) >= 1000000) return '$' + (val / 1000000).toFixed(1) + 'M';
  if (Math.abs(val) >= 1000) return '$' + (val / 1000).toFixed(0) + 'K';
  return val.toFixed(1);
}

function hexToRGBA(hex, alpha) {
  if (!hex) return `rgba(59, 130, 246, ${alpha})`;
  if (hex.startsWith('rgb')) {
    return hex.replace('rgb', 'rgba').replace(')', `, ${alpha})`);
  }
  hex = hex.replace('#', '');
  if (hex.length === 3) hex = hex.split('').map(c => c + c).join('');
  const r = parseInt(hex.slice(0, 2), 16);
  const g = parseInt(hex.slice(2, 4), 16);
  const b = parseInt(hex.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}
