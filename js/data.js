/**
 * data.js — Hierarchical Sample Data (3 Levels)
 *
 * Structure:
 *   Level 0: Years  (2021 · 2022 · 2023)
 *   Level 1: Quarters per year  (Q1–Q4)
 *   Level 2: Months per quarter (Jan–Mar, etc.)
 *
 * Revenue in $M across three product lines:
 *   Software · Hardware · Services
 */

const DATA = {

  /* ---- Level 0: Annual ------------------------------------ */
  years: {
    labels: ['2021', '2022', '2023'],
    datasets: {
      Software: [820,  1140, 1580],
      Hardware: [640,   710,  890],
      Services: [390,   510,  720],
    },
  },

  /* ---- Level 1: Quarterly (keyed by year) ---------------- */
  quarters: {
    '2021': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: {
        Software: [180, 195, 210, 235],
        Hardware: [150, 155, 165, 170],
        Services: [ 80,  95, 100, 115],
      },
    },
    '2022': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: {
        Software: [260, 275, 295, 310],
        Hardware: [165, 175, 180, 190],
        Services: [115, 125, 130, 140],
      },
    },
    '2023': {
      labels: ['Q1', 'Q2', 'Q3', 'Q4'],
      datasets: {
        Software: [360, 385, 410, 425],
        Hardware: [205, 215, 230, 240],
        Services: [165, 175, 185, 195],
      },
    },
  },

  /* ---- Level 2: Monthly (keyed by "year-quarter") -------- */
  months: {
    '2021-Q1': {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: { Software: [55, 60, 65], Hardware: [48, 50, 52], Services: [25, 27, 28] },
    },
    '2021-Q2': {
      labels: ['Apr', 'May', 'Jun'],
      datasets: { Software: [60, 65, 70], Hardware: [50, 52, 53], Services: [30, 32, 33] },
    },
    '2021-Q3': {
      labels: ['Jul', 'Aug', 'Sep'],
      datasets: { Software: [65, 70, 75], Hardware: [53, 55, 57], Services: [32, 34, 34] },
    },
    '2021-Q4': {
      labels: ['Oct', 'Nov', 'Dec'],
      datasets: { Software: [72, 78, 85], Hardware: [54, 57, 59], Services: [36, 38, 41] },
    },
    '2022-Q1': {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: { Software: [80, 85, 95], Hardware: [52, 55, 58], Services: [36, 38, 41] },
    },
    '2022-Q2': {
      labels: ['Apr', 'May', 'Jun'],
      datasets: { Software: [88, 92, 95], Hardware: [56, 58, 61], Services: [40, 42, 43] },
    },
    '2022-Q3': {
      labels: ['Jul', 'Aug', 'Sep'],
      datasets: { Software: [95, 98, 102], Hardware: [58, 60, 62], Services: [42, 43, 45] },
    },
    '2022-Q4': {
      labels: ['Oct', 'Nov', 'Dec'],
      datasets: { Software: [98, 104, 108], Hardware: [62, 63, 65], Services: [44, 47, 49] },
    },
    '2023-Q1': {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: { Software: [112, 118, 130], Hardware: [65, 68, 72], Services: [52, 55, 58] },
    },
    '2023-Q2': {
      labels: ['Apr', 'May', 'Jun'],
      datasets: { Software: [120, 128, 137], Hardware: [70, 72, 73], Services: [56, 58, 61] },
    },
    '2023-Q3': {
      labels: ['Jul', 'Aug', 'Sep'],
      datasets: { Software: [132, 138, 140], Hardware: [75, 77, 78], Services: [60, 62, 63] },
    },
    '2023-Q4': {
      labels: ['Oct', 'Nov', 'Dec'],
      datasets: { Software: [138, 142, 145], Hardware: [78, 80, 82], Services: [63, 66, 66] },
    },
  },
};
