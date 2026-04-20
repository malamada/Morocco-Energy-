/**
 * js/charts.js — Morocco Energy & Imports Observatory
 * ─────────────────────────────────────────────────────
 * All Chart.js chart definitions for dashboard.html
 * Reads from MOROCCO_DATA in data.js
 * Requires: Chart.js loaded before this file
 */

// ── Color palette ──────────────────────────────────────
const COLORS = {
  green:       '#0a4a2f',
  greenMid:    '#0e6e42',
  greenLight:  '#1a9e5e',
  greenPale:   'rgba(10,74,47,0.12)',
  gold:        '#c8973a',
  goldLight:   '#f0c96a',
  red:         '#c0392b',
  slate:       '#64748b',
  steel:       '#5bb8a0',
  amber:       '#d97706',
  blue:        '#3b82f6',
  purple:      '#8b5cf6',
};

// Multi-use series colors
const SERIES_COLORS = [
  COLORS.green, COLORS.gold, COLORS.steel, COLORS.amber,
  COLORS.red, COLORS.blue, COLORS.purple, COLORS.slate
];

// ── Global Chart.js defaults ──────────────────────────
function applyChartDefaults() {
  const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  const textColor = isDark ? '#e8ede8' : '#1a1a16';
  const gridColor = isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)';

  Chart.defaults.font.family = "'IBM Plex Sans', system-ui, sans-serif";
  Chart.defaults.font.size = 12;
  Chart.defaults.color = textColor;
  Chart.defaults.plugins.legend.labels.padding = 16;
  Chart.defaults.plugins.legend.labels.usePointStyle = true;
  Chart.defaults.plugins.tooltip.backgroundColor = isDark ? '#1f231f' : '#111310';
  Chart.defaults.plugins.tooltip.titleColor = '#ffffff';
  Chart.defaults.plugins.tooltip.bodyColor = 'rgba(255,255,255,0.8)';
  Chart.defaults.plugins.tooltip.padding = 12;
  Chart.defaults.plugins.tooltip.cornerRadius = 8;
  Chart.defaults.plugins.tooltip.borderColor = 'rgba(255,255,255,0.1)';
  Chart.defaults.plugins.tooltip.borderWidth = 1;
  Chart.defaults.scale.grid.color = gridColor;
  Chart.defaults.scale.grid.drawBorder = false;
  Chart.defaults.scale.ticks.padding = 8;
}

// ── Chart registry (for export and redraw) ────────────
const chartRegistry = {};

// ── Export chart as PNG ────────────────────────────────
function exportChart(chartId, filename) {
  const chart = chartRegistry[chartId];
  if (!chart) return console.warn('Chart not found:', chartId);
  const a = document.createElement('a');
  a.href = chart.toBase64Image('image/png', 1.0);
  a.download = `${filename}-${new Date().toISOString().slice(0,10)}.png`;
  a.click();
}
window.exportChart = exportChart;

// ── Helper: create gradient fill ──────────────────────
function makeGradient(ctx, colorTop, colorBottom) {
  const gradient = ctx.createLinearGradient(0, 0, 0, 280);
  gradient.addColorStop(0, colorTop);
  gradient.addColorStop(1, colorBottom);
  return gradient;
}

// ═══════════════════════════════════════════════════════
//  CHART 1: Fuel Prices Line Chart
// ═══════════════════════════════════════════════════════
function initFuelPricesChart() {
  const ctx = document.getElementById('fuelPricesChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.fuelPrices;

  chartRegistry.fuelPricesChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Gasoil (Diesel)',
          data: d.gasoil,
          borderColor: COLORS.green,
          backgroundColor: makeGradient(ctx, 'rgba(10,74,47,0.18)', 'rgba(10,74,47,0)'),
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: COLORS.green,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Gasoline (Essence)',
          data: d.gasoline,
          borderColor: COLORS.gold,
          backgroundColor: makeGradient(ctx, 'rgba(200,151,58,0.18)', 'rgba(200,151,58,0)'),
          borderWidth: 2.5,
          pointRadius: 4,
          pointBackgroundColor: COLORS.gold,
          tension: 0.4,
          fill: true,
        },
        {
          label: 'Fuel Oil (Mazout)',
          data: d.fuelOil,
          borderColor: COLORS.slate,
          backgroundColor: 'transparent',
          borderWidth: 2,
          pointRadius: 3,
          pointBackgroundColor: COLORS.slate,
          tension: 0.4,
          borderDash: [5, 3],
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: {
        legend: { position: 'top' },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.dataset.label}: ${ctx.parsed.y.toFixed(2)} MAD`
          }
        }
      },
      scales: {
        y: {
          title: { display: true, text: 'Price (MAD/liter)', font: { size: 11 } },
          beginAtZero: false,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 2: Energy Mix Doughnut
// ═══════════════════════════════════════════════════════
function initEnergyMixChart() {
  const ctx = document.getElementById('energyMixChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.energyMix2024;

  chartRegistry.energyMixChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: d.labels,
      datasets: [{
        data: d.values,
        backgroundColor: [COLORS.gold, COLORS.greenLight, COLORS.steel, '#6b7280', COLORS.amber, '#a1a1aa'],
        borderColor: 'transparent',
        borderWidth: 0,
        hoverBorderColor: '#fff',
        hoverBorderWidth: 2,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: { position: 'right', labels: { font: { size: 11 } } },
        tooltip: {
          callbacks: {
            label: ctx => ` ${ctx.label}: ${ctx.parsed}% of generation`
          }
        }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 3: Renewable Capacity Line Chart
// ═══════════════════════════════════════════════════════
function initRenewableChart() {
  const ctx = document.getElementById('renewableChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.renewableCapacity;

  chartRegistry.renewableChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Solar',
          data: d.solar,
          borderColor: COLORS.gold,
          backgroundColor: makeGradient(ctx, 'rgba(200,151,58,0.2)', 'rgba(200,151,58,0)'),
          fill: true, borderWidth: 2.5, tension: 0.4, pointRadius: 5,
        },
        {
          label: 'Wind',
          data: d.wind,
          borderColor: COLORS.greenLight,
          backgroundColor: makeGradient(ctx, 'rgba(26,158,94,0.15)', 'rgba(26,158,94,0)'),
          fill: true, borderWidth: 2.5, tension: 0.4, pointRadius: 5,
        },
        {
          label: 'Hydro',
          data: d.hydro,
          borderColor: COLORS.steel,
          backgroundColor: 'transparent',
          borderWidth: 2, tension: 0.2, pointRadius: 4, borderDash: [6, 3],
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          title: { display: true, text: 'Installed Capacity (MW)', font: { size: 11 } },
          beginAtZero: true,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 4: LPG Consumption Bar Chart
// ═══════════════════════════════════════════════════════
function initLPGChart() {
  const ctx = document.getElementById('lpgChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.lpgConsumption;

  chartRegistry.lpgChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Butane',
          data: d.butane,
          backgroundColor: COLORS.green,
          borderRadius: 4,
        },
        {
          label: 'Propane',
          data: d.propane,
          backgroundColor: COLORS.gold,
          borderRadius: 4,
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          title: { display: true, text: "'000 Tonnes", font: { size: 11 } },
          beginAtZero: false, stacked: false,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 5: Energy Imports Bill Area Chart
// ═══════════════════════════════════════════════════════
function initEnergyImportsChart() {
  const ctx = document.getElementById('energyImportsChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.energyImportsBill;

  chartRegistry.energyImportsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Energy Import Bill',
        data: d.values,
        borderColor: COLORS.red,
        backgroundColor: makeGradient(ctx, 'rgba(192,57,43,0.2)', 'rgba(192,57,43,0)'),
        fill: true, borderWidth: 2.5, tension: 0.4, pointRadius: 5,
        pointBackgroundColor: COLORS.red,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.parsed.y} billion MAD` }
        }
      },
      scales: {
        y: {
          title: { display: true, text: 'Billion MAD', font: { size: 11 } },
          beginAtZero: true,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 6: Monthly Electricity Bar Chart
// ═══════════════════════════════════════════════════════
function initElectricityChart() {
  const ctx = document.getElementById('electricityChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.electricityMonthly2024;

  chartRegistry.electricityChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Electricity Consumption (GWh)',
        data: d.values,
        backgroundColor: d.values.map((v, i) => {
          const max = Math.max(...d.values);
          const alpha = 0.5 + 0.5 * (v / max);
          return `rgba(10,74,47,${alpha.toFixed(2)})`;
        }),
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.parsed.y.toLocaleString()} GWh` }
        }
      },
      scales: {
        y: {
          title: { display: true, text: 'GWh', font: { size: 11 } },
          beginAtZero: false,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 7: Food Imports Line Chart
// ═══════════════════════════════════════════════════════
function initFoodImportsChart() {
  const ctx = document.getElementById('foodImportsChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.foodImports;

  chartRegistry.foodImportsChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Wheat', data: d.wheat,
          borderColor: COLORS.amber, backgroundColor: makeGradient(ctx, 'rgba(217,119,6,0.15)', 'rgba(217,119,6,0)'),
          fill: true, borderWidth: 2.5, tension: 0.4, pointRadius: 5,
        },
        {
          label: 'Corn', data: d.corn,
          borderColor: COLORS.greenLight, backgroundColor: 'transparent',
          borderWidth: 2, tension: 0.4, pointRadius: 4,
        },
        {
          label: 'Barley', data: d.barley,
          borderColor: COLORS.gold, backgroundColor: 'transparent',
          borderWidth: 2, tension: 0.4, pointRadius: 4,
        },
        {
          label: 'Sugar', data: d.sugar,
          borderColor: COLORS.slate, backgroundColor: 'transparent',
          borderWidth: 2, tension: 0.4, pointRadius: 4, borderDash: [4, 2],
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          title: { display: true, text: 'Million Tonnes', font: { size: 11 } },
          beginAtZero: true,
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 8: Import Categories Pie
// ═══════════════════════════════════════════════════════
function initImportCatChart() {
  const ctx = document.getElementById('importCatChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.importCategories2024;

  chartRegistry.importCatChart = new Chart(ctx, {
    type: 'pie',
    data: {
      labels: d.labels,
      datasets: [{
        data: d.values,
        backgroundColor: SERIES_COLORS,
        borderColor: 'transparent',
        borderWidth: 0,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: 'right', labels: { font: { size: 11 } } },
        tooltip: {
          callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} BNAD` }
        }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 9: Fertilizer Imports Bar
// ═══════════════════════════════════════════════════════
function initFertChart() {
  const ctx = document.getElementById('fertChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.fertImports;

  chartRegistry.fertChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        {
          label: 'Fertilizers', data: d.fertilizer,
          backgroundColor: COLORS.green, borderRadius: 4,
        },
        {
          label: 'Cotton', data: d.cotton,
          backgroundColor: COLORS.gold, borderRadius: 4,
          yAxisID: 'y2',
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'top' } },
      scales: {
        y: { beginAtZero: true, title: { display: true, text: 'KT (Fertilizers)', font: { size: 11 } } },
        y2: { beginAtZero: true, position: 'right', title: { display: true, text: 'KT (Cotton)', font: { size: 11 } }, grid: { drawOnChartArea: false } },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 10: Top Supplier Countries Bar
// ═══════════════════════════════════════════════════════
function initSupplierChart() {
  const ctx = document.getElementById('supplierChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.topSuppliers2024;

  chartRegistry.supplierChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Import Value (Billion MAD)',
        data: d.values,
        backgroundColor: d.values.map((_, i) => SERIES_COLORS[i % SERIES_COLORS.length]),
        borderRadius: 6,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.x} BNAD` } }
      },
      scales: {
        x: { title: { display: true, text: 'Billion MAD', font: { size: 11 } }, beginAtZero: true },
        y: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 11: Compensation Fund Line
// ═══════════════════════════════════════════════════════
function initCompensationChart() {
  const ctx = document.getElementById('compensationChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.compensationFund;

  chartRegistry.compensationChart = new Chart(ctx, {
    type: 'line',
    data: {
      labels: d.labels,
      datasets: [{
        label: 'Caisse de Compensation',
        data: d.values,
        borderColor: COLORS.green,
        backgroundColor: makeGradient(ctx, 'rgba(10,74,47,0.2)', 'rgba(10,74,47,0)'),
        fill: true, borderWidth: 2.5, tension: 0.4, pointRadius: 5,
        pointBackgroundColor: COLORS.green,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { callbacks: { label: ctx => ` ${ctx.parsed.y} billion MAD` } },
        annotation: {
          annotations: {
            peak: {
              type: 'point',
              xValue: 2013, yValue: 35.4,
              backgroundColor: COLORS.red,
              radius: 7,
              label: { content: 'Peak: 35.4B', display: true }
            }
          }
        }
      },
      scales: {
        y: { title: { display: true, text: 'Billion MAD', font: { size: 11 } }, beginAtZero: true },
        x: { grid: { display: false } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 12: Subsidy Breakdown Doughnut
// ═══════════════════════════════════════════════════════
function initSubsidyBreakChart() {
  const ctx = document.getElementById('subsidyBreakChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.subsidyBreakdown2024;

  chartRegistry.subsidyBreakChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: d.labels,
      datasets: [{
        data: d.values,
        backgroundColor: [COLORS.green, COLORS.amber, COLORS.gold, COLORS.steel, COLORS.slate, COLORS.purple],
        borderColor: 'transparent', borderWidth: 0,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: { position: 'right', labels: { font: { size: 11 } } },
        tooltip: { callbacks: { label: ctx => ` ${ctx.label}: ${ctx.parsed} BNAD` } }
      }
    }
  });
}

// ═══════════════════════════════════════════════════════
//  CHART 13: Budget vs Subsidies Combo
// ═══════════════════════════════════════════════════════
function initBudgetChart() {
  const ctx = document.getElementById('budgetChart')?.getContext('2d');
  if (!ctx) return;
  const d = MOROCCO_DATA.budgetVsSubsidies;

  chartRegistry.budgetChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        {
          type: 'bar',
          label: 'National Budget',
          data: d.budget,
          backgroundColor: COLORS.greenPale,
          borderColor: COLORS.green,
          borderWidth: 1.5,
          borderRadius: 4,
          yAxisID: 'y',
        },
        {
          type: 'line',
          label: 'Subsidies (Caisse)',
          data: d.subsidies,
          borderColor: COLORS.gold,
          backgroundColor: 'transparent',
          borderWidth: 2.5, tension: 0.4, pointRadius: 5,
          pointBackgroundColor: COLORS.gold,
          yAxisID: 'y2',
        }
      ]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      interaction: { mode: 'index', intersect: false },
      plugins: { legend: { position: 'top' } },
      scales: {
        y: {
          beginAtZero: true,
          title: { display: true, text: 'Budget (BNAD)', font: { size: 11 } },
        },
        y2: {
          beginAtZero: true,
          position: 'right',
          title: { display: true, text: 'Subsidies (BNAD)', font: { size: 11 } },
          grid: { drawOnChartArea: false },
        },
        x: { grid: { display: false } }
      }
    }
  });
}

// ── Initialize all charts ──────────────────────────────
function initAllCharts() {
  applyChartDefaults();

  // Energy
  initFuelPricesChart();
  initEnergyMixChart();
  initRenewableChart();
  initLPGChart();
  initEnergyImportsChart();
  initElectricityChart();

  // Imports
  initFoodImportsChart();
  initImportCatChart();
  initFertChart();
  initSupplierChart();

  // Subsidies
  initCompensationChart();
  initSubsidyBreakChart();
  initBudgetChart();
}

// ── Re-apply defaults on theme change ─────────────────
function redrawChartsForTheme() {
  applyChartDefaults();
  Object.values(chartRegistry).forEach(chart => {
    if (chart && typeof chart.update === 'function') chart.update();
  });
}
window.redrawChartsForTheme = redrawChartsForTheme;

// ── Auto-init on page load ────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  // Only run on dashboard page
  if (document.getElementById('fuelPricesChart')) {
    // Show spinner, then init
    setTimeout(() => {
      initAllCharts();
      const spinner = document.getElementById('spinnerOverlay');
      if (spinner) {
        spinner.classList.add('hidden');
        setTimeout(() => spinner.remove(), 400);
      }
    }, 800);
  }
});
