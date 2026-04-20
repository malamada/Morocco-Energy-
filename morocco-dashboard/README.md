# 🇲🇦 Morocco Energy & Imports Dashboard

A production-ready, open-source data dashboard tracking Morocco's **energy sector**, **national imports**, and **government subsidies** — with interactive Chart.js visualizations, searchable data tables, dark mode, and multi-language support.

**Live Preview:** `Open index.html in any browser — no server required.`

---

## 📁 Folder Structure

```
morocco-dashboard/
├── index.html          → Homepage with hero, KPIs, sector cards
├── dashboard.html      → Interactive charts (energy, imports, subsidies)
├── data.html           → Searchable & downloadable data tables
├── about.html          → Sources, methodology, API guide
├── css/
│   └── style.css       → Full stylesheet (dark mode, responsive)
├── js/
│   ├── main.js         → Core UI (dark mode, tabs, scroll, nav)
│   ├── charts.js       → All Chart.js chart definitions (13 charts)
│   ├── api.js          → API integration layer (World Bank, IMF, EIA, UN Comtrade)
│   └── data.js         → All static data (single source of truth)
├── assets/
│   ├── images/         → Place og-cover.png and logo images here
│   └── icons/          → Place favicon.ico here
└── README.md
```

---

## ✨ Features

| Feature | Details |
|---|---|
| **13 interactive charts** | Fuel prices, energy mix, renewables, LPG, imports, subsidies |
| **4 data tables** | Energy prices, imports, subsidies, supplier countries |
| **Dark mode** | Persisted in localStorage |
| **Language switcher** | EN / FR / AR with RTL support (UI placeholder) |
| **Export PNG** | Every chart has one-click PNG export |
| **Export CSV** | Every table + "Export All" button |
| **Searchable tables** | Live filter across all columns |
| **Sortable columns** | Click any column header to sort |
| **Scroll animations** | Smooth reveal on scroll |
| **Mobile responsive** | Fully works on phones |
| **SEO ready** | Meta tags, Open Graph, semantic HTML |
| **API ready** | World Bank, IMF, UN Comtrade, EIA placeholders |

---

## 📊 Data Covered

### Energy Sector
- Propane, Butane, LPG consumption & prices
- Natural Gas, Diesel/Gasoil, Gasoline/Essence
- Fuel Oil (Mazout), Coal
- Electricity (national + monthly)
- Solar, Wind, Hydro capacity (2010–2024)
- Energy import bill (billion MAD)
- Renewable energy mix

### National Imports
- Wheat, Sugar, Corn, Barley (million tonnes)
- Cotton, Oils, Fertilizers
- Steel, Wood, Industrial materials
- Top 10 supplier countries by value

### Government Subsidies
- Caisse de Compensation (2010–2024)
- Butane, flour, sugar subsidies
- Budget vs subsidies ratio
- Annual PLF budget totals

---

## 🚀 Deploy to GitHub Pages

### Step 1 — Create a GitHub Repository
```bash
git init
git remote add origin https://github.com/YOUR_USERNAME/morocco-dashboard.git
```

### Step 2 — Push all files
```bash
git add .
git commit -m "Initial dashboard deployment"
git push -u origin main
```

### Step 3 — Enable GitHub Pages
1. Go to your repository → **Settings** → **Pages**
2. Under **Source**, select **Deploy from a branch**
3. Choose branch: `main` / folder: `/ (root)`
4. Click **Save**

### Step 4 — Access your site
Your dashboard will be live at:
```
https://YOUR_USERNAME.github.io/morocco-dashboard/
```

> ⏱ GitHub Pages usually deploys within 1–3 minutes.

---

## 🌐 Deploy to Vercel (Alternative)

```bash
npm install -g vercel
vercel --prod
```

Or drag and drop the project folder at **vercel.com/new**.

---

## 🔄 How to Update Data Monthly

All data lives in **one file**: `js/data.js`

### To add a new year's data:

**Example — Adding 2025 fuel prices:**

```javascript
// In js/data.js, find fuelPrices:
fuelPrices: {
  labels:   [2015, 2016, ..., 2024, 2025],  // ← Add year
  gasoil:   [8.2, 7.8, ..., 13.85, 14.1],   // ← Add new value
  gasoline: [10.0, 9.5, ..., 15.8, 16.2],   // ← Add new value
  fuelOil:  [4.1, 3.5, ..., 6.9, 7.1]       // ← Add new value
},
```

**Update the timestamp:**
```javascript
lastUpdated: "2025-01",  // ← Change this
```

**Push to GitHub:**
```bash
git add js/data.js
git commit -m "Update: January 2025 energy data"
git push
```

GitHub Pages will update automatically within minutes.

---

## 🔌 API Integration Guide

The file `js/api.js` contains ready-to-use async functions:

### World Bank (Free, no key needed)
```javascript
// Get Morocco's renewable electricity share
const data = await MoroccoAPI.fetchMoroccoRenewableShare();
```

### UN Comtrade (Free tier: 100 req/hour)
```javascript
// Get Morocco wheat imports for 2024
const wheat = await MoroccoAPI.fetchMoroccoWheatImport(2024);
```

### EIA Energy Prices (Requires free API key)
```javascript
// 1. Register at: https://www.eia.gov/opendata/
// 2. Set your key in js/api.js:
//    API_KEYS.EIA = 'your_key_here';
// 3. Then call:
const brent = await MoroccoAPI.fetchBrentCrudePrice();
```

### Refresh all live data at once:
```javascript
const liveData = await MoroccoAPI.refreshLiveData();
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Primary Green | `#0a4a2f` |
| Accent Gold | `#c8973a` |
| Background | `#f9f7f3` |
| Dark Background | `#161916` |
| Font Display | Playfair Display |
| Font Body | IBM Plex Sans |
| Font Mono | IBM Plex Mono |

---

## 📡 Data Sources

| Source | What it provides |
|---|---|
| Ministère de l'Énergie (MEM) | Fuel prices, production |
| ONEE | Electricity data |
| Caisse de Compensation | Subsidy expenditures |
| Office des Changes | Import values |
| HCP Morocco | National accounts |
| World Bank Open Data | Development indicators |
| IMF Data Portal | Fiscal data |
| UN Comtrade | Trade flows |
| IEA | Energy balances |
| FAO | Agricultural imports |

---

## ⚠️ Disclaimer

This is an **independent open-data platform**, not official government data. Data is sourced from public institutions but may contain estimates. Do not use as the sole source for official decisions.

---

## 📄 License

MIT License — Free to use, modify, and distribute.

---

*Built with HTML5, CSS3, Vanilla JS, and Chart.js. No frameworks required.*
