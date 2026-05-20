# 📊 Drill-Down Chart Explorer

An interactive chart dashboard featuring **9 chart types** with **3-level drill-down** navigation, built with vanilla HTML, CSS, and Chart.js. Zero build tools — deploy directly to GitHub Pages.

## ✨ Features

- **9 Chart Types**: Area, Area Stacked, Bar, Bar Stacked, Column, Column Stacked, Donut, Line, Pie
- **3-Level Hierarchy**: Year → Quarter → Month
- **Click-to-Drill**: Click any bar, segment, or data point to drill in
- **Breadcrumb Navigation**: Jump back to any ancestor level
- **No dependencies**: Only Chart.js via CDN — no npm, no build step

## 🚀 Deploy to GitHub Pages

### Option A — GitHub UI (easiest)

1. Create a new repo on [github.com](https://github.com/new)
2. Upload all files in this folder
3. Go to **Settings → Pages → Source → Deploy from branch → `main` / `(root)`**
4. Your site is live at `https://<your-username>.github.io/<repo-name>/`

### Option B — Git CLI

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

Then enable GitHub Pages in repo Settings → Pages.

## 📁 Project Structure

```
drilldown-charts/
├── index.html          # Main dashboard (all charts)
├── css/
│   └── style.css       # Styles & design tokens
├── js/
│   ├── data.js         # Hierarchical sample data (3 levels)
│   ├── charts.js       # Chart builder & config logic
│   └── app.js          # State management & UI rendering
└── README.md
```

## 🎮 How to Use

| Action | Result |
|--------|--------|
| Click a bar / segment | Drill into that item |
| **↓ Drill Down** button | Drill into default item |
| **↑ Drill Up** button | Go one level back |
| Breadcrumb link | Jump to any ancestor level |

## 🗂 Data Hierarchy

```
Level 0 — Years:    2021 · 2022 · 2023
Level 1 — Quarters: Q1 · Q2 · Q3 · Q4
Level 2 — Months:   Jan · Feb · Mar (per quarter)
```

Data represents annual software company revenue split across **Software**, **Hardware**, and **Services** product lines.

## 🛠 Local Development

No build step needed. Just open `index.html` in your browser:

```bash
# macOS
open index.html

# Or use any static server
npx serve .
python3 -m http.server 8080
```
