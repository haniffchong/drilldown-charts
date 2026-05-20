/**
 * app.js — State management, DOM rendering, event wiring
 *
 * Depends on: data.js, charts.js (loaded before this file)
 */

/* ============================================================
   Chart definitions
   ============================================================ */
const CHART_DEFS = [
  { id: 'area',         title: 'Area Chart',           type: 'area'       },
  { id: 'area-stacked', title: 'Area Chart Stacked',   type: 'area-stacked' },
  { id: 'bar',          title: 'Bar Chart',            type: 'bar'        },
  { id: 'bar-stacked',  title: 'Bar Chart Stacked',    type: 'bar-stacked' },
  { id: 'column',       title: 'Column Chart',         type: 'column'     },
  { id: 'col-stacked',  title: 'Column Chart Stacked', type: 'col-stacked' },
  { id: 'donut',        title: 'Donut Chart',          type: 'donut'      },
  { id: 'line',         title: 'Line Chart',           type: 'line'       },
  { id: 'pie',          title: 'Pie Chart',            type: 'pie'        },
];

const LEVEL_LABELS = ['YEAR VIEW', 'QUARTERLY', 'MONTHLY'];

/* ============================================================
   State  (one entry per chart)
   ============================================================ */
const STATE = {};
CHART_DEFS.forEach(def => {
  STATE[def.id] = {
    level: 0,
    selectedYear: null,  // e.g. '2022'
    selectedQ:    null,  // e.g. 'Q3'
    chart:        null,  // Chart.js instance
  };
});

/* ============================================================
   Data accessor
   ============================================================ */
function getChartData(id) {
  const s = STATE[id];
  if (s.level === 0) return DATA.years;
  if (s.level === 1) return DATA.quarters[s.selectedYear];
  const key = `${s.selectedYear}-${s.selectedQ}`;
  return DATA.months[key];
}

/* ============================================================
   Breadcrumb HTML builder
   ============================================================ */
function buildBreadcrumb(id) {
  const s = STATE[id];
  if (s.level === 0) {
    return `<span style="color:var(--muted)">All Years</span>`;
  }
  if (s.level === 1) {
    return `<a class="bc-link" data-action="root" data-id="${id}">All Years</a>
            <span class="bc-sep">›</span>
            <span>${s.selectedYear}</span>`;
  }
  return `<a class="bc-link" data-action="root" data-id="${id}">All Years</a>
          <span class="bc-sep">›</span>
          <a class="bc-link l1" data-action="up" data-id="${id}">${s.selectedYear}</a>
          <span class="bc-sep">›</span>
          <span>${s.selectedQ}</span>`;
}

/* ============================================================
   Card HTML builder  (called once on initial render)
   ============================================================ */
function buildCardHTML(def) {
  return `
    <div class="chart-card" id="card-${def.id}">
      <div class="card-header">
        <span class="card-title">${def.title}</span>
        <span class="level-pill l0" id="pill-${def.id}">${LEVEL_LABELS[0]}</span>
      </div>
      <div class="breadcrumb" id="bc-${def.id}">
        <span style="color:var(--muted)">All Years</span>
      </div>
      <div class="chart-wrap" id="wrap-${def.id}">
        <canvas id="canvas-${def.id}"></canvas>
      </div>
      <div class="card-actions">
        <div class="btn-group">
          <button class="btn btn-drill" id="btn-drill-${def.id}"
                  data-action="drill" data-id="${def.id}">↓ Drill Down</button>
          <button class="btn btn-up"    id="btn-up-${def.id}"
                  data-action="up"    data-id="${def.id}" disabled>↑ Drill Up</button>
        </div>
        <span class="card-hint" id="hint-${def.id}">Click element to drill</span>
      </div>
    </div>
  `;
}

/* ============================================================
   Create / recreate canvas and draw chart
   ============================================================ */
function drawChart(def) {
  const s   = STATE[def.id];
  const data = getChartData(def.id);
  const cfg  = buildChartConfig(def.type, data, s.level);
  if (!cfg) return;

  /* Destroy old instance */
  if (s.chart) { s.chart.destroy(); s.chart = null; }

  /* Replace canvas element so Chart.js gets a fresh context */
  const wrap = document.getElementById(`wrap-${def.id}`);
  const old  = document.getElementById(`canvas-${def.id}`);
  if (old) old.remove();
  const canvas = document.createElement('canvas');
  canvas.id = `canvas-${def.id}`;
  wrap.appendChild(canvas);

  s.chart = new Chart(canvas, cfg);

  /* Click-to-drill on chart elements */
  canvas.addEventListener('click', e => {
    if (s.level >= 2) return;
    const pts = s.chart.getElementsAtEventForMode(e, 'nearest', { intersect: true }, false);
    if (!pts.length) return;
    const label = s.chart.data.labels[pts[0].index];
    drillIntoLabel(def.id, label);
  });
}

/* ============================================================
   Refresh UI after state change
   ============================================================ */
function refresh(id) {
  const s   = STATE[id];
  const def = CHART_DEFS.find(d => d.id === id);

  /* Breadcrumb */
  document.getElementById(`bc-${id}`).innerHTML = buildBreadcrumb(id);

  /* Level pill */
  const pill = document.getElementById(`pill-${id}`);
  pill.className = `level-pill l${s.level}`;
  pill.textContent = LEVEL_LABELS[s.level];

  /* Buttons */
  document.getElementById(`btn-drill-${id}`).disabled = s.level >= 2;
  document.getElementById(`btn-up-${id}`).disabled    = s.level === 0;

  /* Hint */
  document.getElementById(`hint-${id}`).textContent =
    s.level < 2 ? 'Click element to drill' : 'Max depth reached';

  /* Redraw */
  drawChart(def);
}

/* ============================================================
   Drill actions
   ============================================================ */

/** Drill into a specific label (from click or breadcrumb) */
function drillIntoLabel(id, label) {
  const s = STATE[id];
  if (s.level === 0) { s.selectedYear = label; s.level = 1; }
  else if (s.level === 1) { s.selectedQ = label; s.level = 2; }
  refresh(id);
}

/** Drill into default label (button press) */
function drillDown(id) {
  const s = STATE[id];
  if (s.level === 0) { s.selectedYear = '2023'; s.level = 1; }
  else if (s.level === 1) { s.selectedQ = 'Q4';   s.level = 2; }
  refresh(id);
}

/** Go one level up */
function drillUp(id) {
  const s = STATE[id];
  if (s.level === 2) { s.selectedQ    = null; s.level = 1; }
  else if (s.level === 1) { s.selectedYear = null; s.level = 0; }
  refresh(id);
}

/** Jump all the way to root */
function drillRoot(id) {
  const s = STATE[id];
  s.level = 0; s.selectedYear = null; s.selectedQ = null;
  refresh(id);
}

/* ============================================================
   Global event delegation
   ============================================================ */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const { action, id } = el.dataset;
  if (action === 'drill') drillDown(id);
  else if (action === 'up') drillUp(id);
  else if (action === 'root') drillRoot(id);
});

/* ============================================================
   Boot
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('chartsGrid');
  grid.innerHTML = CHART_DEFS.map(buildCardHTML).join('');
  CHART_DEFS.forEach(def => drawChart(def));
});
