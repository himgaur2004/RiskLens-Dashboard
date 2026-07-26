/* ============================================================
   DATA SIMULATOR — Generates realistic financial risk data
   Simulates WebSocket-style live updates
   ============================================================ */

export class DataSimulator {
  constructor() {
    this.baseVaR = 4200000;
    this.basePnL = 320000;
  }

  generatePortfolioData() {
    return {
      totalVaR: this.baseVaR + this.jitter(200000),
      varLimit: 8000000,
      varPct: 0.52,
      varConfidence: 0.95,
      varHorizon: '1-Day',
      pnlToday: this.basePnL + this.jitter(50000),
      pnlMtd: 1200000 + this.jitter(100000),
      pnlYtd: 4800000 + this.jitter(200000),
      activeAlerts: 3,
      riskStatus: 'caution',
      sharpeRatio: 0.87 + this.jitter(0.05),
      beta: 1.04 + this.jitter(0.02),
      trackingError: 1.42 + this.jitter(0.1),
      maxDrawdown: -0.082,
      cvar: 6800000 + this.jitter(300000),

      varByAsset: [
        { name: 'Equities',    value: 3100000, pct: 0.738, color: 'var(--color-primitive-blue-500)' },
        { name: 'Fixed Income',value: 700000,  pct: 0.167, color: 'var(--color-primitive-teal-500)' },
        { name: 'FX',          value: 300000,  pct: 0.071, color: 'var(--color-primitive-amber-400)' },
        { name: 'Commodities', value: 100000,  pct: 0.024, color: 'var(--color-primitive-purple-500)' },
      ],

      topContributors: [
        { rank: 1, ticker: 'AAPL US', name: 'Apple Inc.',    varContrib: 1200000, pctTotal: 28.6, change: 2.1 },
        { rank: 2, ticker: 'MSFT US', name: 'Microsoft Corp',varContrib: 900000,  pctTotal: 21.4, change: -0.8 },
        { rank: 3, ticker: 'NVDA US', name: 'NVIDIA Corp',   varContrib: 700000,  pctTotal: 16.7, change: 5.3 },
        { rank: 4, ticker: 'JPM US',  name: 'JPMorgan Chase',varContrib: 400000,  pctTotal: 9.5,  change: -1.2 },
        { rank: 5, ticker: 'TSLA US', name: 'Tesla Inc.',    varContrib: 300000,  pctTotal: 7.1,  change: 3.7 },
      ],

      varHistory: this.generateTimeSeries(30, 3500000, 5500000),
      pnlHistory: this.generateTimeSeries(30, -200000, 500000),
      sectorExposure: [
        { sector: 'Technology', pct: 0.34 },
        { sector: 'Financials', pct: 0.22 },
        { sector: 'Healthcare', pct: 0.15 },
        { sector: 'Consumer',   pct: 0.12 },
        { sector: 'Energy',     pct: 0.09 },
        { sector: 'Other',      pct: 0.08 },
      ],
    };
  }

  generatePositions() {
    return [
      { id: 'AAPL', ticker: 'AAPL US',  name: 'Apple Inc.',      sector: 'Technology', qty: 15000, price: 198.50, mktVal: 2977500, pnl: 45200,  pnlPct: 0.0154, var95: 1200000, delta: 0.82, gamma: 0.045, theta: -12500, vega: 8900, rho: 3400 },
      { id: 'MSFT', ticker: 'MSFT US',  name: 'Microsoft Corp',  sector: 'Technology', qty: 8000,  price: 415.20, mktVal: 3321600, pnl: -21300, pnlPct: -0.0064, var95: 900000,  delta: 0.75, gamma: 0.038, theta: -9800,  vega: 7200, rho: 2800 },
      { id: 'NVDA', ticker: 'NVDA US',  name: 'NVIDIA Corp',     sector: 'Technology', qty: 5000,  price: 875.30, mktVal: 4376500, pnl: 128500, pnlPct: 0.0302, var95: 700000,  delta: 0.91, gamma: 0.062, theta: -18200, vega: 15600, rho: 4100 },
      { id: 'JPM',  ticker: 'JPM US',   name: 'JPMorgan Chase',  sector: 'Financials', qty: 12000, price: 196.80, mktVal: 2361600, pnl: -8700,  pnlPct: -0.0037, var95: 400000,  delta: 0.68, gamma: 0.029, theta: -6500,  vega: 5100, rho: 8200 },
      { id: 'TSLA', ticker: 'TSLA US',  name: 'Tesla Inc.',      sector: 'Consumer',   qty: 3000,  price: 248.90, mktVal: 746700,  pnl: 32100,  pnlPct: 0.0449, var95: 300000,  delta: 0.95, gamma: 0.078, theta: -22100, vega: 19800, rho: 1900 },
      { id: 'JNJ',  ticker: 'JNJ US',   name: 'Johnson & Johnson',sector:'Healthcare', qty: 10000, price: 155.40, mktVal: 1554000, pnl: 5600,   pnlPct: 0.0036, var95: 180000,  delta: 0.45, gamma: 0.018, theta: -3200,  vega: 2800, rho: 5600 },
      { id: 'XOM',  ticker: 'XOM US',   name: 'Exxon Mobil',     sector: 'Energy',     qty: 7000,  price: 112.60, mktVal: 788200,  pnl: -15400, pnlPct: -0.0192, var95: 220000,  delta: 0.58, gamma: 0.025, theta: -4800,  vega: 3900, rho: 4200 },
      { id: 'UNH',  ticker: 'UNH US',   name: 'UnitedHealth',    sector: 'Healthcare', qty: 2500,  price: 542.10, mktVal: 1355250, pnl: 18900,  pnlPct: 0.0141, var95: 250000,  delta: 0.72, gamma: 0.032, theta: -8100,  vega: 6300, rho: 3800 },
    ];
  }

  generateGreeks() {
    return {
      portfolio: { delta: 0.76, gamma: 0.041, theta: -85200, vega: 69600, rho: 34000 },
      limits:    { delta: { min: 0.3, max: 1.2 }, gamma: { min: 0, max: 0.1 }, theta: { min: -150000, max: 0 }, vega: { min: 0, max: 120000 }, rho: { min: 0, max: 60000 } },
      history: {
        delta: this.generateTimeSeries(20, 0.6, 0.9),
        gamma: this.generateTimeSeries(20, 0.02, 0.06),
        theta: this.generateTimeSeries(20, -120000, -50000),
        vega:  this.generateTimeSeries(20, 40000, 90000),
        rho:   this.generateTimeSeries(20, 20000, 45000),
      },
    };
  }

  generateAlerts() {
    const now = Date.now();
    return [
      {
        id: 'ALT-001', priority: 1, status: 'active',
        title: 'VaR Breach — Equity Portfolio EQ-01',
        desc: 'Portfolio VaR ($4.2M) has exceeded 95% of the $4.5M limit. Immediate action required.',
        trigger: 'VaR > 95% of limit',
        source: 'Equity Desk',
        timestamp: new Date(now - 120000).toISOString(),
        acknowledged: false,
      },
      {
        id: 'ALT-002', priority: 2, status: 'active',
        title: 'Near Limit — FX Exposure Delta',
        desc: 'FX portfolio delta is within 5% of the approved limit. Monitor closely.',
        trigger: 'Delta within 5% of limit',
        source: 'FX Desk',
        timestamp: new Date(now - 900000).toISOString(),
        acknowledged: false,
      },
      {
        id: 'ALT-003', priority: 3, status: 'active',
        title: 'Unusual Correlation Shift — Tech/Energy',
        desc: 'Rolling 30-day correlation between Technology and Energy sectors shifted from -0.15 to +0.32.',
        trigger: 'Correlation Δ > 0.3',
        source: 'Risk Analytics',
        timestamp: new Date(now - 3600000).toISOString(),
        acknowledged: false,
      },
      {
        id: 'ALT-004', priority: 4, status: 'active',
        title: 'Data Quality — Delayed Price Feed',
        desc: 'Tokyo exchange price feed is delayed by 45 seconds. Last update: 09:41:32 JST.',
        trigger: 'Feed delay > 30s',
        source: 'Market Data',
        timestamp: new Date(now - 7200000).toISOString(),
        acknowledged: false,
      },
      {
        id: 'ALT-005', priority: 2, status: 'acknowledged',
        title: 'P&L Drawdown Warning — Fund Alpha',
        desc: 'MTD drawdown reached -3.2%, approaching the -5% hard limit.',
        trigger: 'Drawdown > 60% of limit',
        source: 'Portfolio Management',
        timestamp: new Date(now - 86400000).toISOString(),
        acknowledged: true,
        acknowledgedBy: 'Priya Sharma',
        acknowledgedAt: new Date(now - 82800000).toISOString(),
        action: 'Investigating',
        comment: 'Reviewing sector allocation and hedging options. Will rebalance before EOD.',
      },
    ];
  }

  generateSingleAlert() {
    const priorities = [
      { p: 2, title: 'Gamma Exposure Approaching Limit', desc: 'Portfolio gamma has increased to 0.058, approaching the 0.06 limit.' },
      { p: 3, title: 'Volatility Surface Shift Detected', desc: 'Implied volatility for 30-day ATM options increased by 2.5 vols.' },
      { p: 4, title: 'Model Calibration Stale', desc: 'Risk model last calibrated 48 hours ago. Scheduled recalibration recommended.' },
      { p: 3, title: 'Sector Concentration Warning', desc: 'Technology sector exposure has reached 36% of total portfolio, exceeding 35% guideline.' },
      { p: 2, title: 'Credit Spread Widening', desc: 'Investment grade credit spreads widened 15bps in last 2 hours.' },
    ];
    const pick = priorities[Math.floor(Math.random() * priorities.length)];
    return {
      id: 'ALT-' + String(Date.now()).slice(-6),
      priority: pick.p,
      status: 'active',
      title: pick.title,
      desc: pick.desc,
      trigger: 'Automated',
      source: 'Risk Engine',
      timestamp: new Date().toISOString(),
      acknowledged: false,
    };
  }

  generateTimeSeries(points, min, max) {
    const data = [];
    let val = (min + max) / 2;
    for (let i = 0; i < points; i++) {
      val += (Math.random() - 0.5) * (max - min) * 0.15;
      val = Math.max(min, Math.min(max, val));
      data.push(val);
    }
    return data;
  }

  updatePortfolioData(portfolio, positions = [], greeks = null) {
    if (!portfolio) return;
    const oldVaR = portfolio.totalVaR;
    portfolio.totalVaR += this.jitter(60000);
    portfolio.totalVaR = Math.max(2000000, Math.min(7000000, portfolio.totalVaR));
    portfolio.varPct = portfolio.totalVaR / portfolio.varLimit;
    
    portfolio.cvar = portfolio.totalVaR * 1.62 + this.jitter(40000);
    portfolio.pnlToday += this.jitter(25000);
    portfolio.pnlMtd += this.jitter(15000);
    portfolio.pnlYtd += this.jitter(20000);
    portfolio.sharpeRatio += this.jitter(0.015);
    portfolio.sharpeRatio = Math.max(0.3, Math.min(1.5, portfolio.sharpeRatio));
    portfolio.beta += this.jitter(0.01);
    portfolio.trackingError += this.jitter(0.02);

    // Update asset VaR distribution proportionally
    if (portfolio.varByAsset) {
      portfolio.varByAsset[0].value = Math.round(portfolio.totalVaR * 0.738);
      portfolio.varByAsset[1].value = Math.round(portfolio.totalVaR * 0.167);
      portfolio.varByAsset[2].value = Math.round(portfolio.totalVaR * 0.071);
      portfolio.varByAsset[3].value = Math.round(portfolio.totalVaR * 0.024);
    }

    // Push new data point to history
    if (portfolio.varHistory) {
      portfolio.varHistory.push(portfolio.totalVaR);
      if (portfolio.varHistory.length > 60) portfolio.varHistory.shift();
    }
    if (portfolio.pnlHistory) {
      portfolio.pnlHistory.push(portfolio.pnlToday);
      if (portfolio.pnlHistory.length > 60) portfolio.pnlHistory.shift();
    }

    // Update status
    if (portfolio.varPct > 0.95) portfolio.riskStatus = 'breach';
    else if (portfolio.varPct > 0.80) portfolio.riskStatus = 'critical';
    else if (portfolio.varPct > 0.60) portfolio.riskStatus = 'warning';
    else if (portfolio.varPct > 0.40) portfolio.riskStatus = 'caution';
    else portfolio.riskStatus = 'safe';

    // Update position values
    if (positions && positions.length) {
      positions.forEach(pos => {
        const priceDelta = this.jitter(1.25);
        pos.price = Math.max(10, Number((pos.price + priceDelta).toFixed(2)));
        pos.mktVal = Math.round(pos.qty * pos.price);
        const pnlDelta = Math.round(this.jitter(3500));
        pos.pnl += pnlDelta;
        pos.pnlPct = pos.pnl / pos.mktVal;
        pos.var95 = Math.max(50000, pos.var95 + Math.round(this.jitter(15000)));
        pos.delta = Math.max(0.1, Math.min(1.5, Number((pos.delta + this.jitter(0.008)).toFixed(4))));
        pos.gamma = Math.max(0.005, Math.min(0.12, Number((pos.gamma + this.jitter(0.0008)).toFixed(4))));
        pos.theta = Math.round(pos.theta + this.jitter(250));
        pos.vega = Math.max(500, Math.round(pos.vega + this.jitter(300)));
        pos.rho = Math.round(pos.rho + this.jitter(100));
      });
    }

    // Update top contributors dynamically from positions
    if (portfolio.topContributors && positions.length >= 5) {
      portfolio.topContributors.forEach((c, idx) => {
        const matchingPos = positions[idx];
        if (matchingPos) {
          c.varContrib = matchingPos.var95;
          c.pctTotal = Number(((c.varContrib / portfolio.totalVaR) * 100).toFixed(1));
          c.change = Number((c.change + this.jitter(0.3)).toFixed(1));
        }
      });
    }

    // Update greeks
    if (greeks && greeks.portfolio) {
      greeks.portfolio.delta = Number((greeks.portfolio.delta + this.jitter(0.003)).toFixed(4));
      greeks.portfolio.gamma = Number((greeks.portfolio.gamma + this.jitter(0.0003)).toFixed(4));
      greeks.portfolio.theta = Math.round(greeks.portfolio.theta + this.jitter(200));
      greeks.portfolio.vega = Math.round(greeks.portfolio.vega + this.jitter(300));
      greeks.portfolio.rho = Math.round(greeks.portfolio.rho + this.jitter(150));
    }
  }

  jitter(range) {
    return (Math.random() - 0.5) * 2 * range;
  }
}
