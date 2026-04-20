/**
 * js/data.js — Morocco Energy & Imports Observatory
 * ─────────────────────────────────────────────────
 * Single source of truth for all dashboard data.
 * To update monthly: add new entries to the arrays below,
 * then update `lastUpdated`.
 *
 * All monetary values: Moroccan Dirhams (MAD) or billion MAD (BNAD)
 * Volumes: metric tonnes (MT), thousand tonnes (KT), megawatts (MW)
 */

const MOROCCO_DATA = {

  lastUpdated: "2024-11",
  dataRange:   { start: 2010, end: 2024 },

  /* ═══════════════════════════════════════
     ENERGY DATA
  ═══════════════════════════════════════ */

  // Years label array (2015–2024)
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],

  // Fuel prices per liter (MAD)
  fuelPrices: {
    labels: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    gasoil:   [8.2, 7.8, 8.9, 9.4, 9.0, 7.2, 9.1, 13.2, 13.5, 13.85],
    gasoline: [10.0, 9.5, 10.4, 11.1, 11.2, 9.0, 10.8, 15.1, 15.4, 15.8],
    fuelOil:  [4.1, 3.5, 4.0, 5.2, 4.8, 3.2, 4.5, 7.1, 6.8, 6.9]
  },

  // Energy mix (electricity generation share %) — 2024
  energyMix2024: {
    labels: ['Solar', 'Wind', 'Hydro', 'Coal', 'Natural Gas', 'Other'],
    values: [28, 22, 8, 24, 12, 6]
  },

  // Renewable capacity (MW) — cumulative installed
  renewableCapacity: {
    labels: [2010, 2012, 2014, 2016, 2018, 2020, 2022, 2024],
    solar:  [0,   0,   180, 380, 515, 745, 900, 1002],
    wind:   [280, 400, 550, 750, 900, 1100, 1350, 1437],
    hydro:  [1250, 1250, 1270, 1270, 1330, 1330, 1330, 1330]
  },

  // LPG Consumption (thousand tonnes)
  lpgConsumption: {
    labels:   [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    butane:   [1520, 1580, 1640, 1690, 1730, 1720, 1780, 1850, 1900, 1940],
    propane:  [120,  130,  140,  145,  150,  145,  155,  160,  165,  170]
  },

  // Energy imports bill (billion MAD)
  energyImportsBill: {
    labels: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [62, 50, 58, 78, 72, 48, 82, 138, 125, 118]
  },

  // Monthly electricity consumption 2024 (GWh)
  electricityMonthly2024: {
    labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    values: [3200, 2950, 3050, 2900, 3100, 3400, 3800, 3900, 3500, 3200, 3100, 3350]
  },

  /* ═══════════════════════════════════════
     IMPORTS DATA
  ═══════════════════════════════════════ */

  // Food commodity imports (million tonnes)
  foodImports: {
    labels:  [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    wheat:   [3.1, 4.2, 3.8, 3.5, 3.9, 5.1, 4.8, 5.4, 4.6, 4.2],
    sugar:   [0.6, 0.65, 0.68, 0.70, 0.72, 0.75, 0.78, 0.85, 0.82, 0.80],
    corn:    [1.0, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.9, 1.85, 1.8],
    barley:  [0.8, 1.1, 0.9, 0.7, 0.8, 1.5, 1.2, 1.8, 1.4, 1.3]
  },

  // Import category breakdown 2024 (billion MAD)
  importCategories2024: {
    labels: ['Energy', 'Food & Agri', 'Industrial', 'Chemicals', 'Machinery', 'Other'],
    values: [118, 62, 55, 28, 42, 35]
  },

  // Fertilizer & Cotton imports (thousand tonnes)
  fertImports: {
    labels:      [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    fertilizer:  [450, 480, 510, 530, 560, 490, 580, 620, 600, 590],
    cotton:      [35,  38,  40,  42,  44,  38,  46,  48,  45,  44]
  },

  // Top supplier countries 2024 (billion MAD)
  topSuppliers2024: {
    labels: ['Spain', 'France', 'China', 'USA', 'Saudi Arabia', 'Russia', 'Turkey', 'Germany', 'Italy', 'India'],
    values: [68, 45, 58, 32, 28, 22, 18, 16, 14, 12]
  },

  /* ═══════════════════════════════════════
     SUBSIDIES DATA
  ═══════════════════════════════════════ */

  // Caisse de Compensation (billion MAD)
  compensationFund: {
    labels: [2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
    values: [14.5, 22.8, 32.1, 35.4, 28.5, 14.2, 13.8, 12.9, 13.5, 14.2, 12.8, 16.4, 28.7, 20.3, 17.8]
  },

  // Subsidy breakdown 2024 (billion MAD)
  subsidyBreakdown2024: {
    labels: ['Butane Gas', 'Flour/Bread', 'Sugar', 'Other Food', 'Transport', 'Industrial'],
    values: [8.2, 3.8, 2.6, 1.2, 1.1, 0.9]
  },

  // National budget vs subsidies (billion MAD)
  budgetVsSubsidies: {
    labels:    [2018, 2019, 2020, 2021, 2022, 2023, 2024],
    budget:    [395, 410, 425, 450, 490, 530, 578],
    subsidies: [13.5, 14.2, 12.8, 16.4, 28.7, 20.3, 17.8]
  },

  /* ═══════════════════════════════════════
     DATA TABLES (for data.html)
  ═══════════════════════════════════════ */

  energyPricesTable: [
    { year: 2024, product: 'Gasoil (Diesel)', price: '13.85', unit: 'MAD/L', volume: '4,120', importCost: '28.4', change: 2.6 },
    { year: 2024, product: 'Gasoline (Essence)', price: '15.80', unit: 'MAD/L', volume: '1,840', importCost: '14.6', change: 2.6 },
    { year: 2024, product: 'Butane (12kg)', price: '50.00', unit: 'MAD/cyl', volume: '1,940', importCost: '18.2', change: 0 },
    { year: 2024, product: 'Fuel Oil (Mazout)', price: '6.90', unit: 'MAD/L', volume: '820', importCost: '4.2', change: 1.5 },
    { year: 2024, product: 'Natural Gas', price: '—', unit: 'Pipeline', volume: '—', importCost: '5.1', change: -2.1 },
    { year: 2024, product: 'Coal', price: '—', unit: 'MT', volume: '6,200', importCost: '12.8', change: -5.0 },
    { year: 2023, product: 'Gasoil (Diesel)', price: '13.50', unit: 'MAD/L', volume: '4,020', importCost: '27.6', change: 2.3 },
    { year: 2023, product: 'Gasoline (Essence)', price: '15.40', unit: 'MAD/L', volume: '1,790', importCost: '14.0', change: 2.0 },
    { year: 2023, product: 'Butane (12kg)', price: '50.00', unit: 'MAD/cyl', volume: '1,900', importCost: '17.8', change: 0 },
    { year: 2022, product: 'Gasoil (Diesel)', price: '13.20', unit: 'MAD/L', volume: '3,890', importCost: '26.0', change: 45.1 },
    { year: 2022, product: 'Gasoline (Essence)', price: '15.10', unit: 'MAD/L', volume: '1,720', importCost: '13.2', change: 39.8 },
    { year: 2022, product: 'Butane (12kg)', price: '50.00', unit: 'MAD/cyl', volume: '1,850', importCost: '17.1', change: 0 },
    { year: 2021, product: 'Gasoil (Diesel)', price: '9.10', unit: 'MAD/L', volume: '3,650', importCost: '17.9', change: 26.4 },
    { year: 2021, product: 'Gasoline (Essence)', price: '10.80', unit: 'MAD/L', volume: '1,640', importCost: '9.4', change: 20.0 },
    { year: 2020, product: 'Gasoil (Diesel)', price: '7.20', unit: 'MAD/L', volume: '3,380', importCost: '13.0', change: -20.9 },
    { year: 2019, product: 'Gasoil (Diesel)', price: '9.00', unit: 'MAD/L', volume: '3,520', importCost: '17.3', change: -4.3 },
  ],

  importsTable: [
    { year: 2024, commodity: 'Wheat', category: 'Food', volume: '4.20', value: '14.8', topSupplier: 'France / Ukraine', change: -8.7 },
    { year: 2024, commodity: 'Sugar', category: 'Food', volume: '0.80', value: '4.2', topSupplier: 'Brazil', change: -2.4 },
    { year: 2024, commodity: 'Corn (Maize)', category: 'Food', volume: '1.80', value: '5.1', topSupplier: 'Argentina / Ukraine', change: -2.7 },
    { year: 2024, commodity: 'Barley', category: 'Agricultural', volume: '1.30', value: '3.4', topSupplier: 'France / Australia', change: -7.1 },
    { year: 2024, commodity: 'Soybean Oil', category: 'Food', volume: '0.52', value: '2.8', topSupplier: 'Argentina', change: 4.0 },
    { year: 2024, commodity: 'Cotton', category: 'Agricultural', volume: '0.044', value: '0.9', topSupplier: 'USA / Brazil', change: -4.3 },
    { year: 2024, commodity: 'Fertilizers', category: 'Agricultural', volume: '0.59', value: '4.1', topSupplier: 'Russia / Canada', change: -1.7 },
    { year: 2024, commodity: 'Steel', category: 'Industrial', volume: '2.10', value: '18.4', topSupplier: 'Spain / China', change: 5.0 },
    { year: 2024, commodity: 'Wood & Lumber', category: 'Industrial', volume: '0.85', value: '3.8', topSupplier: 'Portugal / Sweden', change: 1.5 },
    { year: 2024, commodity: 'Coal', category: 'Industrial', volume: '6.20', value: '12.8', topSupplier: 'South Africa / Russia', change: -5.0 },
    { year: 2023, commodity: 'Wheat', category: 'Food', volume: '4.60', value: '16.2', topSupplier: 'France / Ukraine', change: -14.8 },
    { year: 2023, commodity: 'Sugar', category: 'Food', volume: '0.82', value: '4.3', topSupplier: 'Brazil', change: -3.5 },
    { year: 2023, commodity: 'Corn (Maize)', category: 'Food', volume: '1.85', value: '5.2', topSupplier: 'Ukraine / USA', change: -2.6 },
    { year: 2023, commodity: 'Steel', category: 'Industrial', volume: '2.00', value: '17.5', topSupplier: 'Spain / China', change: 2.6 },
    { year: 2022, commodity: 'Wheat', category: 'Food', volume: '5.40', value: '22.8', topSupplier: 'France / Canada', change: 16.8 },
    { year: 2022, commodity: 'Steel', category: 'Industrial', volume: '1.95', value: '17.1', topSupplier: 'Spain / Turkey', change: 8.3 },
  ],

  subsidiesTable: [
    { year: 2024, program: 'Butane Gas Subsidy', amount: '8.2', budgetPct: '1.4', beneficiaries: '~10M households', notes: 'Fixed price 50 MAD/12kg' },
    { year: 2024, program: 'Flour/Bread Subsidy', amount: '3.8', budgetPct: '0.66', beneficiaries: 'All consumers', notes: 'National flour fund' },
    { year: 2024, program: 'Sugar Subsidy', amount: '2.6', budgetPct: '0.45', beneficiaries: 'All consumers', notes: 'Subsidized retail price' },
    { year: 2024, program: 'Total Caisse de Comp.', amount: '17.8', budgetPct: '3.08', beneficiaries: 'All Moroccans', notes: 'Full fund total' },
    { year: 2023, program: 'Butane Gas Subsidy', amount: '9.1', budgetPct: '1.72', beneficiaries: '~10M households', notes: 'Fixed price 50 MAD/12kg' },
    { year: 2023, program: 'Total Caisse de Comp.', amount: '20.3', budgetPct: '3.83', beneficiaries: 'All Moroccans', notes: 'Full fund total' },
    { year: 2022, program: 'Butane Gas Subsidy', amount: '16.8', budgetPct: '3.43', beneficiaries: '~10M households', notes: 'Crisis year — oil spike' },
    { year: 2022, program: 'Total Caisse de Comp.', amount: '28.7', budgetPct: '5.86', beneficiaries: 'All Moroccans', notes: 'Peak — post COVID + Ukraine war' },
    { year: 2021, program: 'Total Caisse de Comp.', amount: '16.4', budgetPct: '3.64', beneficiaries: 'All Moroccans', notes: 'Recovery year' },
    { year: 2020, program: 'Total Caisse de Comp.', amount: '12.8', budgetPct: '3.01', beneficiaries: 'All Moroccans', notes: 'COVID-19 year — lower oil prices' },
    { year: 2019, program: 'Total Caisse de Comp.', amount: '14.2', budgetPct: '3.46', beneficiaries: 'All Moroccans', notes: 'Stable year' },
    { year: 2015, program: 'Total Caisse de Comp.', amount: '14.2', budgetPct: '3.86', beneficiaries: 'All Moroccans', notes: 'Post-fuel subsidy reform' },
    { year: 2013, program: 'Total Caisse de Comp.', amount: '35.4', budgetPct: '10.1', beneficiaries: 'All Moroccans', notes: 'Historical peak pre-reform' },
  ],

  suppliersTable: [
    { country: 'Spain', product: 'Steel & Metals', volume: '1.20', value: '10.8', share: 68, year: 2024 },
    { country: 'France', product: 'Wheat', volume: '1.80', value: '6.3', share: 43, year: 2024 },
    { country: 'China', product: 'Industrial Goods', volume: '—', value: '58.0', share: 17, year: 2024 },
    { country: 'Saudi Arabia', product: 'Crude Oil', volume: '—', value: '28.0', share: 24, year: 2024 },
    { country: 'USA', product: 'Aircraft & Tech', volume: '—', value: '32.0', share: 9, year: 2024 },
    { country: 'Brazil', product: 'Sugar & Soy', volume: '0.75', value: '5.8', share: 94, year: 2024 },
    { country: 'Argentina', product: 'Corn & Soy Oil', volume: '0.80', value: '4.2', share: 44, year: 2024 },
    { country: 'Ukraine', product: 'Wheat & Corn', volume: '1.20', value: '5.4', share: 29, year: 2024 },
    { country: 'South Africa', product: 'Coal', volume: '2.80', value: '5.8', share: 45, year: 2024 },
    { country: 'Russia', product: 'Coal & Fertilizers', volume: '3.40', value: '8.2', share: 38, year: 2024 },
    { country: 'Portugal', product: 'Wood & Lumber', volume: '0.40', value: '1.8', share: 47, year: 2024 },
    { country: 'Turkey', product: 'Steel / Textiles', volume: '0.62', value: '5.2', share: 30, year: 2024 },
    { country: 'Germany', product: 'Machinery', volume: '—', value: '16.0', share: 22, year: 2024 },
    { country: 'India', product: 'Chemicals & Pharma', volume: '—', value: '12.0', share: 18, year: 2024 },
  ]

}; // end MOROCCO_DATA

// Export for module-based setups (Node.js / bundlers)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = MOROCCO_DATA;
}
