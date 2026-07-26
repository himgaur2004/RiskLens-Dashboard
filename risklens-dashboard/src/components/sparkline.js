/* ============================================================
   SPARKLINE RENDERER — Canvas-based minimal sparklines
   Min width 60px, height 16-24px, no axes/labels
   ============================================================ */

export class SparklineRenderer {
  static renderAll() {
    document.querySelectorAll('[data-sparkline]').forEach(container => {
      const dataStr = container.dataset.sparkline;
      const color = container.dataset.sparkColor || 'var(--color-primitive-blue-400)';
      const data = dataStr.split(',').map(Number);
      if (data.length < 2) return;
      SparklineRenderer.draw(container, data, color);
    });
  }

  static draw(container, data, color) {
    let canvas = container.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      container.appendChild(canvas);
    }

    const dpr = window.devicePixelRatio || 1;
    const rect = container.getBoundingClientRect();
    const w = rect.width || 60;
    const h = rect.height || 20;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';

    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const padding = 2;

    // Resolve CSS variable color
    const resolvedColor = getComputedColor(color);
    const isPositive = data[data.length - 1] >= data[0];
    const lineColor = resolvedColor || (isPositive ? '#18c97e' : '#ef4563');

    // Draw area fill
    ctx.beginPath();
    ctx.moveTo(padding, h - padding);
    data.forEach((val, i) => {
      const x = padding + (i / (data.length - 1)) * (w - 2 * padding);
      const y = h - padding - ((val - min) / range) * (h - 2 * padding);
      ctx.lineTo(x, y);
    });
    ctx.lineTo(w - padding, h - padding);
    ctx.closePath();
    const gradient = ctx.createLinearGradient(0, 0, 0, h);
    gradient.addColorStop(0, hexToRGBA(lineColor, 0.2));
    gradient.addColorStop(1, hexToRGBA(lineColor, 0.02));
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw line
    ctx.beginPath();
    data.forEach((val, i) => {
      const x = padding + (i / (data.length - 1)) * (w - 2 * padding);
      const y = h - padding - ((val - min) / range) * (h - 2 * padding);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw latest point highlight
    const lastX = w - padding;
    const lastY = h - padding - ((data[data.length - 1] - min) / range) * (h - 2 * padding);
    ctx.beginPath();
    ctx.arc(lastX, lastY, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = lineColor;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(lastX, lastY, 4, 0, Math.PI * 2);
    ctx.strokeStyle = hexToRGBA(lineColor, 0.3);
    ctx.lineWidth = 1;
    ctx.stroke();
  }
}

function getComputedColor(cssVar) {
  if (cssVar.startsWith('var(')) {
    const varName = cssVar.replace('var(', '').replace(')', '');
    return getComputedStyle(document.documentElement).getPropertyValue(varName).trim();
  }
  return cssVar;
}

function hexToRGBA(hex, alpha) {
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
