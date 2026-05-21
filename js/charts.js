/**
 * charts.js — Chart configuration builder
 *
 * Exports: buildChartConfig(type, chartData, level)
 */

/* ---- Colour palettes per level ---------------------------- */
const BG_PAL = {
  0: ['rgba(0,229,255,0.82)',   'rgba(0,229,255,0.55)',   'rgba(0,229,255,0.32)'],
  1: ['rgba(255,107,107,0.82)', 'rgba(255,107,107,0.55)', 'rgba(255,107,107,0.32)'],
  2: ['rgba(167,139,250,0.82)', 'rgba(167,139,250,0.55)', 'rgba(167,139,250,0.32)'],
};
const BORDER_PAL = {
  0: ['rgb(0,229,255)',    'rgb(0,200,220)',    'rgb(0,170,190)'],
  1: ['rgb(255,107,107)', 'rgb(225,85,85)',    'rgb(195,65,65)'],
  2: ['rgb(167,139,250)', 'rgb(147,119,230)', 'rgb(127,99,210)'],
};

/* Multi-series colours (consistent across stacked charts) */
const SERIES_COLORS = [
  { bg: 'rgba(0,229,255,0.72)',   border: 'rgb(0,229,255)' },
  { bg: 'rgba(255,107,107,0.72)', border: 'rgb(255,107,107)' },
  { bg: 'rgba(167,139,250,0.72)', border: 'rgb(167,139,250)' },
];

/* Pie / donut segment colours */
const PIE_COLORS = [
  'rgba(0,229,255,0.82)',
  'rgba(255,107,107,0.82)',
  'rgba(167,139,250,0.82)',
  'rgba(251,191,36,0.82)',
  'rgba(52,211,153,0.82)',
  'rgba(251,113,133,0.82)',
];

/* ---- Shared axis style ------------------------------------ */
function axisStyle() {
  return {
    ticks: {
      color: 'rgba(232,234,240,0.38)',
      font: { family: 'DM Mono', size: 10 },
    },
    grid:   { color: 'rgba(255,255,255,0.04)' },
    border: { color: 'rgba(255,255,255,0.06)' },
  };
}

/* ---- Shared tooltip config -------------------------------- */
function tooltipConfig(valueFormatter) {
  return {
    backgroundColor: 'rgba(17,19,24,0.96)',
    titleColor: '#e8eaf0',
    bodyColor: 'rgba(232,234,240,0.65)',
    borderColor: 'rgba(255,255,255,0.07)',
    borderWidth: 1,
    titleFont: { family: 'Syne', size: 12, weight: '700' },
    bodyFont:  { family: 'DM Mono', size: 11 },
    padding: 10,
    callbacks: {
      label: ctx => valueFormatter(ctx),
    },
  };
}

/* ---- Shared legend config --------------------------------- */
const legendConfig = {
  labels: {
    color: 'rgba(232,234,240,0.55)',
    font: { family: 'DM Mono', size: 10 },
    boxWidth: 10,
    boxHeight: 10,
    padding: 12,
  },
};

/* ---- Base options (cartesian charts) ----------------------
   isHorizontal: true for bar charts with indexAxis:'y',
   where the numeric value is in ctx.parsed.x, not ctx.parsed.y
   ------------------------------------------------------------ */
function baseOptions(level, extraScales = {}, isHorizontal = false) {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 380, easing: 'easeOutQuart' },
    plugins: {
      legend: legendConfig,
      tooltip: tooltipConfig(ctx => {
        // Horizontal bars: value is on the x-axis; vertical: y-axis
        const v = isHorizontal ? ctx.parsed.x : ctx.parsed.y;
        return ` $${v}M`;
      }),
    },
    scales: {
      x: { ...axisStyle(), ...extraScales.x },
      y: { ...axisStyle(), ...extraScales.y },
    },
  };
}

/* ---- Circular options (pie / donut) ----------------------- */
function circularOptions() {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration: 380 },
    plugins: {
      legend: {
        position: 'right',
        labels: {
          color: 'rgba(232,234,240,0.55)',
          font: { family: 'DM Mono', size: 10 },
          boxWidth: 10,
          boxHeight: 10,
          padding: 8,
        },
      },
      tooltip: tooltipConfig(ctx => {
        const total = ctx.dataset.data.reduce((a, b) => a + b, 0);
        return ` $${ctx.parsed}M (${Math.round(ctx.parsed / total * 100)}%)`;
      }),
    },
  };
}

/* ---- Helper: sum datasets per label index ----------------- */
function flatSum(chartData) {
  const { labels, datasets } = chartData;
  const keys = Object.keys(datasets);
  return labels.map((_, i) => keys.reduce((acc, k) => acc + datasets[k][i], 0));
}

/* ============================================================
   MAIN EXPORT: buildChartConfig
   ============================================================ */
function buildChartConfig(type, chartData, level) {
  const { labels, datasets } = chartData;
  const seriesNames = Object.keys(datasets);
  const pal   = BG_PAL[level];
  const bpal  = BORDER_PAL[level];
  const flat  = flatSum(chartData);

  switch (type) {

    /* ---- Area -------------------------------------------- */
    case 'area':
      return {
        type: 'line',
        data: {
          labels,
          datasets: [{
            label: 'Total Revenue',
            data: flat,
            fill: true,
            backgroundColor: pal[0].replace(/[\d.]+\)$/, '0.12)'),
            borderColor: bpal[0],
            borderWidth: 2,
            pointBackgroundColor: bpal[0],
            pointRadius: 4,
            pointHoverRadius: 7,
            tension: 0.42,
          }],
        },
        options: baseOptions(level),
      };

    /* ---- Area Stacked ------------------------------------ */
    case 'area-stacked':
      return {
        type: 'line',
        data: {
          labels,
          datasets: seriesNames.map((name, i) => ({
            label: name,
            data: datasets[name],
            fill: true,
            backgroundColor: SERIES_COLORS[i].bg.replace('0.72', '0.18'),
            borderColor: SERIES_COLORS[i].border,
            borderWidth: 2,
            pointBackgroundColor: SERIES_COLORS[i].border,
            pointRadius: 3,
            pointHoverRadius: 6,
            tension: 0.42,
          })),
        },
        options: baseOptions(level, { y: { stacked: true } }),
      };

    /* ---- Bar (horizontal) -------------------------------- */
    case 'bar':
      return {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Total Revenue',
            data: flat,
            backgroundColor: pal[0],
            borderColor: bpal[0],
            borderWidth: 1,
            borderRadius: 3,
          }],
        },
        options: { ...baseOptions(level, {}, true), indexAxis: 'y' },
      };

    /* ---- Bar Stacked (horizontal) ------------------------ */
    case 'bar-stacked':
      return {
        type: 'bar',
        data: {
          labels,
          datasets: seriesNames.map((name, i) => ({
            label: name,
            data: datasets[name],
            backgroundColor: SERIES_COLORS[i].bg,
            borderColor: SERIES_COLORS[i].border,
            borderWidth: 1,
            borderRadius: 2,
          })),
        },
        options: {
          ...baseOptions(level, {}, true),
          indexAxis: 'y',
          scales: {
            x: { stacked: true, ...axisStyle() },
            y: { stacked: true, ...axisStyle() },
          },
        },
      };

    /* ---- Column (vertical) ------------------------------- */
    case 'column':
      return {
        type: 'bar',
        data: {
          labels,
          datasets: [{
            label: 'Total Revenue',
            data: flat,
            backgroundColor: pal[0],
            borderColor: bpal[0],
            borderWidth: 1,
            borderRadius: 4,
          }],
        },
        options: baseOptions(level),
      };

    /* ---- Column Stacked (vertical) ----------------------- */
    case 'col-stacked':
      return {
        type: 'bar',
        data: {
          labels,
          datasets: seriesNames.map((name, i) => ({
            label: name,
            data: datasets[name],
            backgroundColor: SERIES_COLORS[i].bg,
            borderColor: SERIES_COLORS[i].border,
            borderWidth: 1,
            borderRadius: 2,
          })),
        },
        options: baseOptions(level, {
          x: { stacked: true },
          y: { stacked: true },
        }),
      };

    /* ---- Donut ------------------------------------------- */
    case 'donut':
      return {
        type: 'doughnut',
        data: {
          labels,
          datasets: [{
            data: flat,
            backgroundColor: PIE_COLORS.slice(0, labels.length),
            borderColor: 'rgba(17,19,24,0.85)',
            borderWidth: 2,
            hoverOffset: 8,
          }],
        },
        options: circularOptions(),
      };

    /* ---- Line -------------------------------------------- */
    case 'line':
      return {
        type: 'line',
        data: {
          labels,
          datasets: seriesNames.map((name, i) => ({
            label: name,
            data: datasets[name],
            borderColor: SERIES_COLORS[i].border,
            backgroundColor: 'transparent',
            borderWidth: 2,
            pointBackgroundColor: SERIES_COLORS[i].border,
            pointRadius: 4,
            pointHoverRadius: 7,
            tension: 0.35,
          })),
        },
        options: baseOptions(level),
      };

    /* ---- Pie --------------------------------------------- */
    case 'pie':
      return {
        type: 'pie',
        data: {
          labels,
          datasets: [{
            data: flat,
            backgroundColor: PIE_COLORS.slice(0, labels.length),
            borderColor: 'rgba(17,19,24,0.85)',
            borderWidth: 2,
            hoverOffset: 8,
          }],
        },
        options: circularOptions(),
      };

    default:
      console.warn('[charts.js] Unknown chart type:', type);
      return null;
  }
}
