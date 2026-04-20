/**
 * js/api.js — Morocco Energy & Imports Observatory
 * ─────────────────────────────────────────────────
 * API Integration Layer
 *
 * PURPOSE:
 *   This file provides async functions to fetch live data from external APIs.
 *   All functions return data in the same shape as the static objects in data.js,
 *   so they can be used as drop-in replacements.
 *
 * HOW TO ACTIVATE:
 *   1. Obtain API keys from the relevant provider (World Bank, IMF, etc.)
 *   2. Set your keys in the API_KEYS object below
 *   3. Call the function from charts.js or data.js instead of static data
 *   4. Handle loading/error states with the spinner in main.js
 *
 * NOTE: World Bank and UN Comtrade APIs are free and require no key.
 *       EIA and some IMF endpoints may require registration.
 */

// ── API Configuration ──────────────────────────────────
const API_CONFIG = {
  WORLD_BANK_BASE: 'https://api.worldbank.org/v2',
  IMF_BASE:        'https://www.imf.org/external/datamapper/api/v1',
  UN_COMTRADE_BASE:'https://comtradeapi.un.org/data/v1/get',
  EIA_BASE:        'https://api.eia.gov/v2',
  MOROCCO_CODE:    'MA',  // ISO country code for Morocco (World Bank)
  MOROCCO_NUM:     504,   // Numeric code for Morocco (UN Comtrade)
};

// ── API Keys (fill these in when you have them) ─────────
const API_KEYS = {
  EIA:        'YOUR_EIA_API_KEY_HERE',      // From: https://www.eia.gov/opendata/
  UN_COMTRADE:'YOUR_COMTRADE_KEY_HERE',     // From: https://comtradeplus.un.org/
  WORLD_BANK: null,                          // Free, no key required
  IMF:        null,                          // Free, no key required
};

// ── Shared fetch helper ─────────────────────────────────
/**
 * Generic fetch with timeout and error handling.
 * @param {string} url
 * @param {object} options
 * @returns {Promise<any>} parsed JSON
 */
async function apiFetch(url, options = {}, timeout = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const res = await fetch(url, { ...options, signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText} — ${url}`);
    return await res.json();
  } catch (err) {
    clearTimeout(timer);
    console.warn('[API] Request failed:', url, err.message);
    throw err;
  }
}

/* ═══════════════════════════════════════════════════════
   WORLD BANK API
   Docs: https://datahelpdesk.worldbank.org/knowledgebase/articles/889392
   Free. No key required.
   Example indicator codes:
     EG.USE.PCAP.KG.OE  — Energy use (kg of oil equivalent per capita)
     EG.IMP.CONS.ZS      — Energy imports (% of energy use)
     EG.ELC.RNEW.ZS      — Renewable electricity output (% of total)
     NE.IMP.GNFS.ZS      — Imports of goods and services (% of GDP)
     EP.PMP.SGAS.CD      — Pump price for gasoline (USD / liter) — not always available
═══════════════════════════════════════════════════════ */

/**
 * Fetch a World Bank indicator for Morocco.
 * @param {string} indicator  — e.g. 'EG.IMP.CONS.ZS'
 * @param {number} startYear  — e.g. 2015
 * @param {number} endYear    — e.g. 2024
 * @returns {Promise<Array<{year:string, value:number}>>}
 */
async function fetchWorldBankData(indicator, startYear = 2015, endYear = 2024) {
  const url = `${API_CONFIG.WORLD_BANK_BASE}/country/${API_CONFIG.MOROCCO_CODE}/indicator/${indicator}`
            + `?format=json&date=${startYear}:${endYear}&per_page=50`;
  const json = await apiFetch(url);
  // World Bank returns [ metadata, dataArray ]
  const dataArray = json[1] || [];
  return dataArray
    .filter(d => d.value !== null)
    .map(d => ({ year: parseInt(d.date), value: d.value }))
    .sort((a, b) => a.year - b.year);
}

/**
 * Example: Fetch Morocco's renewable electricity share from World Bank.
 * Usage: const renewData = await fetchMoroccoRenewableShare();
 */
async function fetchMoroccoRenewableShare() {
  return fetchWorldBankData('EG.ELC.RNEW.ZS', 2015, 2023);
}

/**
 * Example: Fetch Morocco's energy import dependency.
 * Usage: const importDep = await fetchMoroccoEnergyImportDep();
 */
async function fetchMoroccoEnergyImportDep() {
  return fetchWorldBankData('EG.IMP.CONS.ZS', 2015, 2023);
}

/* ═══════════════════════════════════════════════════════
   IMF DATA API
   Docs: https://www.imf.org/external/datamapper/api/help
   Free. No key required.
   Common dataset IDs:
     WEO     — World Economic Outlook
     GFS     — Government Finance Statistics
     CPI     — Consumer Price Index
   Common indicator IDs:
     GGXONLB_NGDP  — Government net lending/borrowing (% GDP)
     GGXWDG_NGDP   — Government gross debt (% GDP)
     PPPPC         — GDP per capita (PPP)
═══════════════════════════════════════════════════════ */

/**
 * Fetch IMF indicator for Morocco.
 * @param {string} indicator  — e.g. 'GGXONLB_NGDP'
 * @returns {Promise<object>} raw IMF response
 */
async function fetchIMFData(indicator) {
  const url = `${API_CONFIG.IMF_BASE}/${indicator}/MAR`; // MAR = Morocco IMF country code
  const json = await apiFetch(url);
  return json?.values?.[indicator]?.MAR || {};
}

/* ═══════════════════════════════════════════════════════
   UN COMTRADE API
   Docs: https://comtradeplus.un.org/TradeFlow
   Free tier: 100 requests/hour without key
   API key unlocks higher limits.

   Key HS commodity codes for Morocco imports:
     1001 — Wheat
     1701 — Sugar (raw cane)
     1005 — Corn (maize)
     1003 — Barley
     5201 — Cotton (not carded)
     2709 — Crude petroleum oils
     2711 — Liquefied petroleum gas
     7207 — Steel semi-finished products
     3102 — Fertilizers (nitrogen)
     4407 — Wood sawn/chipped
═══════════════════════════════════════════════════════ */

/**
 * Fetch Morocco import data for a commodity from UN Comtrade.
 * @param {string} cmdCode  — HS code, e.g. '1001' for wheat
 * @param {number} year
 * @returns {Promise<Array>} trade flow records
 */
async function fetchUNComtrade(cmdCode, year = 2023) {
  // Note: UN Comtrade Plus API requires different auth. This is v1 legacy format.
  const url = `${API_CONFIG.UN_COMTRADE_BASE}`
            + `?reporterCode=${API_CONFIG.MOROCCO_NUM}`
            + `&period=${year}`
            + `&cmdCode=${cmdCode}`
            + `&flowCode=M`  // M = Imports
            + `&partnerCode=0`
            + `&format=JSON&subscription-key=${API_KEYS.UN_COMTRADE}`;
  const json = await apiFetch(url);
  return json?.data || [];
}

/**
 * Example: Get wheat import volume for Morocco.
 * Usage: const wheatData = await fetchMoroccoWheatImport(2023);
 */
async function fetchMoroccoWheatImport(year = 2023) {
  const data = await fetchUNComtrade('1001', year);
  const totalKg = data.reduce((sum, row) => sum + (row.netWgt || 0), 0);
  return { year, commodity: 'Wheat', volumeKg: totalKg, volumeMT: totalKg / 1_000_000 };
}

/* ═══════════════════════════════════════════════════════
   EIA (U.S. Energy Information Administration) API
   Docs: https://www.eia.gov/opendata/
   Requires free API key.
   Useful for: Brent crude price, LPG price benchmarks,
               natural gas prices as global reference.

   Series IDs:
     PET.RBRTE.M  — Brent crude oil spot price (monthly, USD/barrel)
     NG.RNGWHHD.M — Henry Hub natural gas price (monthly, USD/MMBtu)
═══════════════════════════════════════════════════════ */

/**
 * Fetch EIA energy price series data.
 * @param {string} seriesId  — e.g. 'PET.RBRTE.M'
 * @param {string} frequency — 'monthly' | 'annual'
 * @returns {Promise<Array<{period: string, value: number}>>}
 */
async function fetchEIAData(seriesId, frequency = 'monthly') {
  if (!API_KEYS.EIA || API_KEYS.EIA === 'YOUR_EIA_API_KEY_HERE') {
    console.warn('[API] EIA key not set. Add your key to API_KEYS.EIA in api.js');
    return [];
  }
  const url = `${API_CONFIG.EIA_BASE}/seriesid/${seriesId}`
            + `?api_key=${API_KEYS.EIA}&frequency=${frequency}&sort[0][column]=period&sort[0][direction]=desc&length=24`;
  const json = await apiFetch(url);
  return json?.response?.data || [];
}

/**
 * Fetch Brent crude oil price (useful as Morocco import cost proxy).
 * Usage: const brent = await fetchBrentCrudePrice();
 */
async function fetchBrentCrudePrice() {
  return fetchEIAData('PET.RBRTE.M', 'monthly');
}

/* ═══════════════════════════════════════════════════════
   MOROCCO OPEN DATA
   Docs: https://data.gov.ma (if/when available)
   Alternative: HCP (Haut-Commissariat au Plan) published JSON

   These are placeholder functions for when official
   Morocco open data APIs become available.
═══════════════════════════════════════════════════════ */

/**
 * Placeholder: Fetch data from Morocco's national data portal.
 * @param {string} endpoint — API endpoint path
 * @param {object} params   — query parameters
 */
async function fetchMoroccoOpenData(endpoint, params = {}) {
  const BASE = 'https://data.gov.ma/api/3/action/'; // Example CKAN format
  const queryString = new URLSearchParams(params).toString();
  const url = `${BASE}${endpoint}?${queryString}`;
  console.info('[API] Fetching Morocco open data:', url);
  return apiFetch(url);
}

/**
 * Placeholder: Fetch ONEE electricity data.
 * Implement when ONEE publishes open data API.
 */
async function fetchONEEElectricity() {
  console.warn('[API] ONEE API not yet implemented. Using static data.');
  // Replace with actual API call when available
  return MOROCCO_DATA.electricityMonthly2024;
}

/**
 * Placeholder: Fetch Caisse de Compensation reports.
 * Currently sourced from annual PDF reports.
 */
async function fetchCaisseCompensation(year = 2024) {
  console.warn('[API] Caisse de Compensation API not yet implemented. Using static data.');
  return MOROCCO_DATA.compensationFund.values.at(-1);
}

/* ═══════════════════════════════════════════════════════
   COMPOSITE DATA FETCHER
   Combines multiple API sources into the MOROCCO_DATA shape.
   Call this to refresh all data from live APIs.
═══════════════════════════════════════════════════════ */

/**
 * Refresh all live data from APIs.
 * Falls back to static data if any API call fails.
 * Usage: await refreshLiveData();
 */
async function refreshLiveData() {
  console.info('[API] Refreshing live data...');
  const results = {};

  // World Bank: Renewable share
  try {
    results.renewableShare = await fetchMoroccoRenewableShare();
    console.info('[API] ✓ Renewable share loaded from World Bank');
  } catch {
    console.warn('[API] Falling back to static renewable data');
    results.renewableShare = null;
  }

  // World Bank: Energy import dependency
  try {
    results.energyImportDep = await fetchMoroccoEnergyImportDep();
    console.info('[API] ✓ Energy import dependency loaded from World Bank');
  } catch {
    console.warn('[API] Falling back to static energy import data');
    results.energyImportDep = null;
  }

  // EIA: Brent crude (international benchmark)
  try {
    results.brentCrude = await fetchBrentCrudePrice();
    console.info('[API] ✓ Brent crude price loaded from EIA');
  } catch {
    console.warn('[API] EIA Brent crude unavailable — check API key');
    results.brentCrude = null;
  }

  console.info('[API] Live data refresh complete', results);
  return results;
}

// Make available globally
window.MoroccoAPI = {
  fetchWorldBankData,
  fetchMoroccoRenewableShare,
  fetchMoroccoEnergyImportDep,
  fetchIMFData,
  fetchUNComtrade,
  fetchMoroccoWheatImport,
  fetchEIAData,
  fetchBrentCrudePrice,
  fetchMoroccoOpenData,
  fetchONEEElectricity,
  fetchCaisseCompensation,
  refreshLiveData,
  API_CONFIG,
};
