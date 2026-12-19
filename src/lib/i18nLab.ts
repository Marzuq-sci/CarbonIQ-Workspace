"use client";

import { useI18n, type LocaleCode } from "./i18n";

export interface LabTranslationDict {
  labKicker: string;
  labTitle: string;
  labSubtitle: string;
  labStep1Title: string;
  labStep1Body: string;
  labStep2Title: string;
  labStep2Body: string;
  labStep3Title: string;
  labStep3Body: string;
  labComputeNotice: string;
  mcKicker: string;
  mcSubtitle: string;
  mcShowGuide: string;
  mcHideGuide: string;
  mcRegionLabel: string;
  mcRegionAll: string;
  mcRegionGhana: string;
  mcRegionEu: string;
  mcRegionUk: string;
  mcWhoLabel: string;
  mcProblemLabel: string;
  mcOutputLabel: string;
  mcDecisionLabel: string;
  mcOpenBtn: string;
  mcCase1Title: string;
  mcCase1Who: string;
  mcCase1Problem: string;
  mcCase1Output: string;
  mcCase1Action: string;
  mcCase2Title: string;
  mcCase2Who: string;
  mcCase2Problem: string;
  mcCase2Output: string;
  mcCase2Action: string;
  mcCase3Title: string;
  mcCase3Who: string;
  mcCase3Problem: string;
  mcCase3Output: string;
  mcCase3Action: string;
  mcCase4Title: string;
  mcCase4Who: string;
  mcCase4Problem: string;
  mcCase4Output: string;
  mcCase4Action: string;
  corBadge: string;
  corTitle: string;
  corActiveLabel: string;
  corJurisdictionLabel: string;
  corActivityLabel: string;
  corBoundaryLabel: string;
  corGuideNote: string;
  corOysterLabel: string;
  corOysterLane: string;
  corOysterNote: string;
  corFlightLabel: string;
  corFlightLane: string;
  corFlightNote: string;
  corAccraLabel: string;
  corAccraLane: string;
  corAccraNote: string;
  corCbamLabel: string;
  corCbamLane: string;
  corCbamNote: string;
  cbamBadge: string;
  cbamTitle: string;
  cbamSubtitle: string;
  cbamLocksActive: string;
  cbamBatchesWord: string;
  cbamAll: string;
  cbamMetalsOnly: string;
  cbamLocalOnly: string;
  cbamLocked: string;
  cbamAwaiting: string;
  cbamResetBtn: string;
  cbamConfirmBtn: string;
  cbamScopeMetal: string;
  cbamScopeLocal: string;
  cbamStatusVerifier: string;
  cbamStatusLocal: string;
  cbamInstructionNote: string;
}

const EN_LAB: LabTranslationDict = {
  labKicker: "Tier-3 Quantum-Inspired Optimization, Monte Carlo & Offline MRV Core",
  labTitle: "How to Use the QUBO Lab, VPP Scheduler & Checkout",
  labSubtitle:
    "Follow these three steps to run exact low-emission routing, stress-test sensor or budget uncertainty, and export reproducible audit files.",
  labStep1Title: "1. Run Exact 8-Qubit Routing & 30-Qubit VPP",
  labStep1Body:
    "Evaluate all 256 corridor states exactly to bypass high-PM2.5 idling hotspots, or run 30-qubit annealing to shift evening electricity peaks into solar hours.",
  labStep2Title: "2. Stress-Test With Monte Carlo",
  labStep2Body:
    "Toggle coastal humidity calibration, 6-replica Parallel Tempering MCMC, and P10/P50/P90 revenue bands, then download .csv, .py, or OpenQASM 3.0 (.qasm).",
  labStep3Title: "3. Activate Passes Without Exposing Credentials",
  labStep3Body:
    "Paste a signed CIQ1 voucher for instant offline ECDSA P-256 activation or log a pending order (24h GMT verification). Never enter wallet passcodes or card numbers.",
  labComputeNotice:
    "Honest compute scope: exact 2^8 = 256 statevector enumeration runs for 8-qubit routing; 30-qubit and larger runs execute via classical annealing and Monte Carlo.",
  mcKicker: "Practical Real-World Applications - Why Run Monte Carlo Here?",
  mcSubtitle:
    "Monte Carlo stress-tests routes, coastal sensors, and CBAM cash-flow budgets against real weather, traffic, and price swings before you spend funds or sign contracts.",
  mcShowGuide: "Show Practical Guide",
  mcHideGuide: "Hide Practical Guide",
  mcRegionLabel: "Focus Region:",
  mcRegionAll: "All Regions (4)",
  mcRegionGhana: "Ghana & Accra",
  mcRegionEu: "EU & Global Trade",
  mcRegionUk: "United Kingdom",
  mcWhoLabel: "Who uses it:",
  mcProblemLabel: "Real-world problem:",
  mcOutputLabel: "What it calculates:",
  mcDecisionLabel: "Practical instruction:",
  mcOpenBtn: "Open in Monte Carlo Lab",
  mcCase1Title: "A. Coastal Humidity & Optical Sensor Stress Test",
  mcCase1Who: "Fleet Dispatchers · City Air-Quality Teams · Sensor Engineers",
  mcCase1Problem:
    "Low-cost optical dust sensors absorb moisture in 75%-90% coastal humidity and inflate PM2.5 readings, risking false alerts.",
  mcCase1Output:
    "Compares raw vs. BME280/SHT31-calibrated corridor savings across hundreds of noisy frames with a 95% confidence band.",
  mcCase1Action:
    "Run this before deploying field boxes or publishing city air maps to confirm your clean bypass still wins under heavy humidity drift.",
  mcCase2Title: "B. Parallel Tempering MCMC Route Stability",
  mcCase2Who: "Logistics Managers · EV Shuttle Operators · Transport Planners",
  mcCase2Problem:
    "Shortest-distance GPS routes trap fleets in stop-and-go idling, while simple heuristics break during sudden rush-hour spikes.",
  mcCase2Output:
    "Runs 6 coupled thermal chains to test how reliably the low-emission bypass beats congested corridors under random traffic shocks.",
  mcCase2Action:
    "Lock in standing delivery or commuter detours only when ground-state hitting probability stays high across congestion surges.",
  mcCase3Title: "C. MRV Credit & EU/UK CBAM Cash-Flow Risk",
  mcCase3Who: "Scrap-Metal Exporters · EU/UK CBAM Importers · Climate Financiers",
  mcCase3Problem:
    "Single-number revenue forecasts break when carbon prices, transit ridership, or weighbridge pass rates fluctuate monthly.",
  mcCase3Output:
    "Calculates P10 (conservative floor), P50 (expected budget), and P90 (upside) credit volumes and EUR/GBP/GHS revenue bands.",
  mcCase3Action:
    "Use P10 for bankable grant or contract floors, P50 for operating budgets, and export the .csv table straight into your finance model.",
  mcCase4Title: "D. Chunked Antithetic Streaming (Audit-Grade Proof)",
  mcCase4Who: "Accredited Verifiers · Municipal Auditors · Quantitative Researchers",
  mcCase4Problem:
    "Small 100-row spreadsheets are easily challenged as noisy or cherry-picked during formal regulatory or academic review.",
  mcCase4Output:
    "Streams variance-reduced antithetic draws smoothly in browser chunks and exports a reproducible Python batch script (.py).",
  mcCase4Action:
    "Run local chunks to tighten error bars on-device, then share the exported .py script and JSON bundle for independent replay.",
  corBadge: "Portable Zero-Custody PQC Identity · UK · Aviation · Ghana · EU CBAM",
  corTitle: "Cross-Corridor Transit, Flight & Provenance Switcher",
  corActiveLabel: "Active Corridor",
  corJurisdictionLabel: "Jurisdiction & Currency",
  corActivityLabel: "Sample Activity / Mass",
  corBoundaryLabel: "Ledger Lane & Compliance Boundary",
  corGuideNote:
    "Instruction: Select a corridor below to inspect how CarbonIQ keeps local transit, aviation, and industrial CBAM metal records strictly separated.",
  corOysterLabel: "London Oyster / TfL",
  corOysterLane: "Local Urban Transit Stream (Non-CBAM)",
  corOysterNote: "Logged to portable PQC identity without exposing raw personal journey history.",
  corFlightLabel: "Flight (LHR <-> ACC / Global)",
  corFlightLane: "Cross-Border Aviation Telemetry (Separate Ledger)",
  corFlightNote: "Tracked as distinct aviation emissions-never merged with urban transit or CBAM goods.",
  corAccraLabel: "Accra & Ghana Rail",
  corAccraLane: "Ghana Civic, Rail, Packaging & PM2.5 Stream",
  corAccraNote: "Offline-first queue with masked treasury settlement and calibrated local air context.",
  corCbamLabel: "EU / UK CBAM Corridor",
  corCbamLane: "CBAM Metal Scope (Iron, Steel, Aluminium)",
  corCbamNote: "Structured chain-of-custody evidence for accredited verifier review; excludes household waste.",
  cbamBadge: "Two-Stage Anti-Fraud MRV · EU / UK CBAM Pre-Audit Provenance",
  cbamTitle: "Chain-of-Custody & Two-Stage Verification Ledger",
  cbamSubtitle:
    "Separates secondary metals (iron, steel, aluminium) from non-CBAM local packaging and air telemetry. Structured records support downstream reviewers without replacing accredited verifiers.",
  cbamLocksActive: "Two-Stage Locks Active",
  cbamBatchesWord: "batches",
  cbamAll: "All Streams",
  cbamMetalsOnly: "CBAM Metals Only",
  cbamLocalOnly: "Local / Non-CBAM",
  cbamLocked: "Gate + Hub Locked",
  cbamAwaiting: "Awaiting Hub Lock",
  cbamResetBtn: "Reset Hub Weighbridge Lock",
  cbamConfirmBtn: "Confirm Hub Weighbridge Lock",
  cbamScopeMetal: "CBAM Metal Pre-Audit Scope",
  cbamScopeLocal: "Local Civic / Non-CBAM Stream",
  cbamStatusVerifier: "Ready for Accredited Verifier Review",
  cbamStatusLocal: "Local Civic / Non-CBAM Stream",
  cbamInstructionNote:
    "Instruction: Click Confirm or Reset on any batch card to test how pickup claims remain pending until independent Hub weighbridge matching.",
};

const LAB_DICTIONARIES: Record<LocaleCode, LabTranslationDict> = {
  en: EN_LAB,
  fr: {
    ...EN_LAB,
    cbamBadge: "MRV Anti-Fraude en Deux Ã‰tapes · PrÃ©-Audit CBAM UE / RU",
    cbamTitle: "Registre de ChaÃ®ne de TraÃ§abilitÃ© & Double VÃ©rification",
    cbamSubtitle: "SÃ©pare les mÃ©taux secondaires (fer, acier, aluminium) des emballages locaux et capteurs d'air sans remplacer les vÃ©rificateurs accrÃ©ditÃ©s.",
    cbamLocksActive: "Verrous Double Ã‰tape Actifs",
    cbamBatchesWord: "lots",
    cbamAll: "Tous les Flux",
    cbamMetalsOnly: "MÃ©taux CBAM Uniquement",
    cbamLocalOnly: "Local / Hors CBAM",
    cbamLocked: "Portail + Pesage VerrouillÃ©s",
    cbamAwaiting: "En Attente du Pont-Bascule",
    cbamResetBtn: "RÃ©initialiser le Verrou Pesage",
    cbamConfirmBtn: "Confirmer le Verrou Pesage Hub",
    cbamScopeMetal: "PÃ©rimÃ¨tre PrÃ©-Audit MÃ©taux CBAM",
    cbamScopeLocal: "Flux Civique Local / Hors CBAM",
    cbamStatusVerifier: "PrÃªt pour Revue par VÃ©rificateur AccrÃ©ditÃ©",
    cbamStatusLocal: "Flux Civique Local / Hors CBAM",
    cbamInstructionNote: "Consigne : Cliquez sur Confirmer ou RÃ©initialiser pour voir comment un lot reste en attente jusqu'Ã  confirmation sur le pont-bascule du Hub.",
  },
  es: {
    ...EN_LAB,
    cbamBadge: "MRV Antifraude en Dos Etapas · Pre-AuditorÃ­a CBAM",
    cbamTitle: "Registro de Cadena de Custodia y Doble VerificaciÃ³n",
    cbamSubtitle: "Separa metales secundarios (hierro, acero, aluminio) de residuos locales sin reemplazar a los verificadores acreditados.",
    cbamLocksActive: "Candados de Dos Etapas Activos",
    cbamBatchesWord: "lotes",
    cbamAll: "Todos los Flujos",
    cbamMetalsOnly: "Solo Metales CBAM",
    cbamLocalOnly: "Local / No CBAM",
    cbamLocked: "Puerta + BÃ¡scula Verificados",
    cbamAwaiting: "Esperando BÃ¡scula del Hub",
    cbamResetBtn: "Reiniciar Candado de BÃ¡scula",
    cbamConfirmBtn: "Confirmar Pesaje en BÃ¡scula Hub",
    cbamScopeMetal: "Alcance Pre-AuditorÃ­a Metales CBAM",
    cbamScopeLocal: "Flujo CÃ­vico Local / No CBAM",
    cbamStatusVerifier: "Listo para RevisiÃ³n de Verificador Acreditado",
    cbamStatusLocal: "Flujo CÃ­vico Local / No CBAM",
    cbamInstructionNote: "InstrucciÃ³n: Pulsa Confirmar o Reiniciar en cualquier lote para comprobar que el registro espera la confirmaciÃ³n independiente en bÃ¡scula.",
  },
  ar: {
    ...EN_LAB,
    cbamBadge: "ØªØ­Ù‚Ù‚ MRV Ø«Ù†Ø§Ø¦ÙŠ Ø§Ù„Ù…Ø±Ø­Ù„Ø© Ø¶Ø¯ Ø§Ù„ØªØ²ÙˆÙŠØ± · Ù…Ø§ Ù‚Ø¨Ù„ ØªØ¯Ù‚ÙŠÙ‚ CBAM",
    cbamTitle: "Ø³Ø¬Ù„ Ø³Ù„Ø³Ù„Ø© Ø§Ù„Ø­ÙØ¸ ÙˆØ§Ù„ØªØ­Ù‚Ù‚ Ø«Ù†Ø§Ø¦ÙŠ Ø§Ù„Ù…Ø±Ø­Ù„Ø©",
    cbamSubtitle: "ÙŠÙØµÙ„ Ø§Ù„Ù…Ø¹Ø§Ø¯Ù† Ø§Ù„Ù…Ø¹Ø§Ø¯ ØªØ¯ÙˆÙŠØ±Ù‡Ø§ (Ø§Ù„Ø­Ø¯ÙŠØ¯ ÙˆØ§Ù„ØµÙ„Ø¨ ÙˆØ§Ù„Ø£Ù„Ù…Ù†ÙŠÙˆÙ…) Ø¹Ù† Ø§Ù„ØªØºÙ„ÙŠÙ Ø§Ù„Ù…Ø­Ù„ÙŠ ÙˆØ¨ÙŠØ§Ù†Ø§Øª Ø§Ù„Ù‡ÙˆØ§Ø¡ Ø¯ÙˆÙ† Ø§Ø³ØªØ¨Ø¯Ø§Ù„ Ø§Ù„Ù…Ø¯Ù‚Ù‚ÙŠÙ† Ø§Ù„Ù…Ø¹ØªÙ…Ø¯ÙŠÙ†.",
    cbamLocksActive: "Ø£Ù‚ÙØ§Ù„ Ø§Ù„Ù…Ø±Ø­Ù„ØªÙŠÙ† Ø§Ù„Ù†Ø´Ø·Ø©",
    cbamBatchesWord: "Ø¯ÙØ¹Ø§Øª",
    cbamAll: "ÙƒÙ„ Ø§Ù„ØªØ¯ÙÙ‚Ø§Øª",
    cbamMetalsOnly: "Ù…Ø¹Ø§Ø¯Ù† CBAM ÙÙ‚Ø·",
    cbamLocalOnly: "Ù…Ø­Ù„ÙŠ / Ø®Ø§Ø±Ø¬ CBAM",
    cbamLocked: "ØªÙ… Ù‚ÙÙ„ Ø§Ù„Ø¨ÙˆØ§Ø¨Ø© + Ø§Ù„Ù…ÙŠØ²Ø§Ù†",
    cbamAwaiting: "Ø¨Ø§Ù†ØªØ¸Ø§Ø± Ù…ÙŠØ²Ø§Ù† Ø§Ù„Ù…Ø±ÙƒØ²",
    cbamResetBtn: "Ø¥Ø¹Ø§Ø¯Ø© Ø¶Ø¨Ø· Ù‚ÙÙ„ Ø§Ù„Ù…ÙŠØ²Ø§Ù†",
    cbamConfirmBtn: "ØªØ£ÙƒÙŠØ¯ Ù‚ÙÙ„ Ù…ÙŠØ²Ø§Ù† Ø§Ù„Ù…Ø±ÙƒØ²",
    cbamScopeMetal: "Ù†Ø·Ø§Ù‚ Ù…Ø§ Ù‚Ø¨Ù„ ØªØ¯Ù‚ÙŠÙ‚ Ù…Ø¹Ø§Ø¯Ù† CBAM",
    cbamScopeLocal: "Ù…Ø³Ø§Ø± Ù…Ø¯Ù†ÙŠ Ù…Ø­Ù„ÙŠ / Ø®Ø§Ø±Ø¬ CBAM",
    cbamStatusVerifier: "Ø¬Ø§Ù‡Ø² Ù„Ù…Ø±Ø§Ø¬Ø¹Ø© Ø§Ù„Ù…Ø¯Ù‚Ù‚ Ø§Ù„Ù…Ø¹ØªÙ…Ø¯",
    cbamStatusLocal: "Ù…Ø³Ø§Ø± Ù…Ø¯Ù†ÙŠ Ù…Ø­Ù„ÙŠ / Ø®Ø§Ø±Ø¬ CBAM",
    cbamInstructionNote: "Ø§Ù„ØªØ¹Ù„ÙŠÙ…Ø§Øª: Ø§Ù†Ù‚Ø± Ø¹Ù„Ù‰ ØªØ£ÙƒÙŠØ¯ Ø£Ùˆ Ø¥Ø¹Ø§Ø¯Ø© Ø¶Ø¨Ø· Ø¹Ù„Ù‰ Ø£ÙŠ Ø¯ÙØ¹Ø© Ù„Ø§Ø®ØªØ¨Ø§Ø± Ø¨Ù‚Ø§Ø¡ Ø§Ù„Ø³Ø¬Ù„ Ù…Ø¹Ù„Ù‚Ø§Ù‹ Ø­ØªÙ‰ Ù…Ø·Ø§Ø¨Ù‚ØªÙ‡ Ø¹Ù„Ù‰ Ù…ÙŠØ²Ø§Ù† Ø§Ù„Ù…Ø±ÙƒØ².",
  },
  tw: {
    ...EN_LAB,
    labStep3Body: "Fa CIQ1 voucher bue ntÉ›m offline (ECDSA P-256). NkyerÉ›w bank kokoam nsÉ›mfua anaa MoMo kokoam nÉ”ma biara wÉ” ha.",
    cbamTitle: "Chain-of-Custody & Weighbridge NhwehwÉ›mu Abien",
    cbamSubtitle: "Yi dade ne aluminium a wÉ”asan ayÉ› fi nwura foforo ne mframa nsÉ›m ho ma nhwehwÉ›mufo a wÉ”wÉ” tumi.",
    cbamLocksActive: "NhwehwÉ›mu Abien a Awie",
    cbamBatchesWord: "nkoaa",
    cbamAll: "Nyinaa",
    cbamMetalsOnly: "CBAM Dade Nkoaa",
    cbamLocalOnly: "Kurom / ÆnyÉ› CBAM",
    cbamLocked: "Gate + Hub Awie",
    cbamAwaiting: "RetwÉ›n Hub Weighbridge",
    cbamResetBtn: "San SÉ” Weighbridge HwÉ›",
    cbamConfirmBtn: "Gye Hub Weighbridge Tom",
    cbamInstructionNote: "AkwankyerÉ›: Mia Gye Tom anaa San SÉ” HwÉ› so hwÉ› sÉ›nea nwura boaboani twÉ›n Hub weighbridge adanse.",
  },
  yo: {
    ...EN_LAB,
    cbamTitle: "Ã€ká»sÃ­láº¹Ì€ ÃŒtá»pinpin & ÃŒjáº¹ÌrÃ¬Ã­sÃ­ ÃŒwá»Ì€n áº¸Ì€áº¹Ì€mejÃ¬",
    cbamConfirmBtn: "Jáº¹ÌrÃ¬Ã­sÃ­ ÃŒwá»Ì€n Hub",
    cbamResetBtn: "TÃºn ÃŒwá»Ì€n Hub á¹¢e",
    cbamInstructionNote: "ÃŒtá»Ìsá»ÌnÃ : Táº¹ Jáº¹ÌrÃ¬Ã­sÃ­ tÃ bÃ­ TÃºn á¹¢e lÃ¡ti rÃ­ bÃ­ Ã¬kÃ³já»pá»Ì€ á¹£e Å„ dÃºrÃ³ de Ã¬jáº¹ÌrÃ¬Ã­sÃ­ Ã²á¹£Ã¹wá»Ì€n Hub.",
  },
  ha: {
    ...EN_LAB,
    cbamTitle: "Littafin Tabbatarwa Mataki Biyu (Gate + Hub)",
    cbamConfirmBtn: "Tabbatar da Sikeli a Hub",
    cbamResetBtn: "Sake Saita Sikeli",
    cbamInstructionNote: "Umarni: Danna Tabbatar ko Sake Saita don ganin yadda lissafin shara ke jiran tabbatarwar sikeli a Hub.",
  },
  sw: {
    ...EN_LAB,
    cbamTitle: "Daftari la Ufuatiliaji na Uthibitisho Hatua Mbili",
    cbamLocksActive: "Kufuli za Hatua Mbili",
    cbamBatchesWord: "mizigo",
    cbamAll: "Yote",
    cbamMetalsOnly: "Vyuma vya CBAM Pekee",
    cbamLocalOnly: "Ndani / Sio CBAM",
    cbamLocked: "Lango + Mizani Imethibitishwa",
    cbamAwaiting: "Inasubiri Mizani ya Kituo",
    cbamResetBtn: "Weka Upya Mizani",
    cbamConfirmBtn: "Thibitisha Mizani ya Kituo",
    cbamInstructionNote: "Maelekezo: Bofya Thibitisha au Weka Upya kuona jinsi mzigo unavyosubiri uthibitisho huru wa mizani.",
  },
  hi: {
    ...EN_LAB,
    cbamTitle: "à¤šà¥‡à¤¨-à¤‘à¤«à¤¼-à¤•à¤¸à¥à¤Ÿà¤¡à¥€ à¤”à¤° à¤¦à¥‹-à¤šà¤°à¤£à¥€à¤¯ à¤µà¤œà¤¨ à¤¸à¤¤à¥à¤¯à¤¾à¤ªà¤¨ à¤²à¥‡à¤œà¤°",
    cbamAll: "à¤¸à¤­à¥€ à¤¸à¥à¤Ÿà¥à¤°à¥€à¤®",
    cbamMetalsOnly: "à¤•à¥‡à¤µà¤² CBAM à¤§à¤¾à¤¤à¥à¤à¤",
    cbamLocalOnly: "à¤¸à¥à¤¥à¤¾à¤¨à¥€à¤¯ / à¤—à¥ˆà¤°-CBAM",
    cbamLocked: "à¤—à¥‡à¤Ÿ + à¤¹à¤¬ à¤²à¥‰à¤• à¤ªà¥‚à¤°à¥à¤£",
    cbamAwaiting: "à¤¹à¤¬ à¤µà¤œà¤¨ à¤•à¥€ à¤ªà¥à¤°à¤¤à¥€à¤•à¥à¤·à¤¾",
    cbamResetBtn: "à¤¹à¤¬ à¤µà¤œà¤¨ à¤²à¥‰à¤• à¤°à¥€à¤¸à¥‡à¤Ÿ à¤•à¤°à¥‡à¤‚",
    cbamConfirmBtn: "à¤¹à¤¬ à¤µà¤œà¤¨ à¤²à¥‰à¤• à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤•à¤°à¥‡à¤‚",
    cbamInstructionNote: "à¤¨à¤¿à¤°à¥à¤¦à¥‡à¤¶: à¤•à¤¿à¤¸à¥€ à¤­à¥€ à¤¬à¥ˆà¤š à¤ªà¤° à¤ªà¥à¤·à¥à¤Ÿà¤¿ à¤¯à¤¾ à¤°à¥€à¤¸à¥‡à¤Ÿ à¤•à¥à¤²à¤¿à¤• à¤•à¤°à¥‡à¤‚ à¤”à¤° à¤¦à¥‡à¤–à¥‡à¤‚ à¤•à¤¿ à¤¹à¤¬ à¤µà¤œà¤¨ à¤®à¤¿à¤²à¤¾à¤¨ à¤¤à¤• à¤°à¤¿à¤•à¥‰à¤°à¥à¤¡ à¤•à¥ˆà¤¸à¥‡ à¤²à¤‚à¤¬à¤¿à¤¤ à¤°à¤¹à¤¤à¤¾ à¤¹à¥ˆà¥¤",
  },
  pt: {
    ...EN_LAB,
    cbamTitle: "Registro de Cadeia de CustÃ³dia e VerificaÃ§Ã£o em Duas Etapas",
    cbamAll: "Todos os Fluxos",
    cbamMetalsOnly: "Apenas Metais CBAM",
    cbamLocalOnly: "Local / NÃ£o CBAM",
    cbamLocked: "PortÃ£o + BalanÃ§a Confirmados",
    cbamAwaiting: "Aguardando BalanÃ§a do Hub",
    cbamResetBtn: "Reiniciar Trava da BalanÃ§a",
    cbamConfirmBtn: "Confirmar Pesagem na BalanÃ§a Hub",
    cbamInstructionNote: "InstruÃ§Ã£o: Clique em Confirmar ou Reiniciar para ver como o lote aguarda confirmaÃ§Ã£o independente na balanÃ§a do Hub.",
  },
  id: {
    ...EN_LAB,
    cbamTitle: "Buku Besar Rantai Pengawasan & Verifikasi Dua Tahap",
    cbamAll: "Semua Aliran",
    cbamMetalsOnly: "Khusus Logam CBAM",
    cbamLocalOnly: "Lokal / Non-CBAM",
    cbamLocked: "Gerbang + Timbangan Terkunci",
    cbamAwaiting: "Menunggu Timbangan Hub",
    cbamResetBtn: "Reset Kunci Timbangan",
    cbamConfirmBtn: "Konfirmasi Timbangan Hub",
    cbamInstructionNote: "Instruksi: Klik Konfirmasi atau Reset pada batch mana pun untuk melihat proses verifikasi independen di Hub.",
  },
  zh: {
    ...EN_LAB,
    cbamBadge: "åŒé˜¶æ®µé˜²æ¬ºè¯ˆ MRV · EU / UK CBAM é¢„å®¡æº¯æº",
    cbamTitle: "ç›‘ç®¡é“¾ä¸ŽåŒé˜¶æ®µæ ¸æŸ¥è´¦æœ¬",
    cbamSubtitle: "å°†å†ç”Ÿé‡‘å±žï¼ˆé“ã€é’¢ã€é“ï¼‰ä¸Žéž CBAM æœ¬åœ°åŒ…è£…åŠç©ºæ°”é¥æµ‹ä¸¥æ ¼åˆ†ç¦»ï¼Œè¾…åŠ©ä¸‹æ¸¸æ ¸æŸ¥è€Œä¸æ›¿ä»£è®¤è¯æ ¸æŸ¥æœºæž„ã€‚",
    cbamLocksActive: "å·²æ¿€æ´»åŒé˜¶æ®µé”",
    cbamBatchesWord: "æ‰¹æ¬¡",
    cbamAll: "å…¨éƒ¨æµå‘",
    cbamMetalsOnly: "ä»… CBAM é‡‘å±ž",
    cbamLocalOnly: "æœ¬åœ° / éž CBAM",
    cbamLocked: "é—¨å²— + åœ°ç£…å·²é”å®š",
    cbamAwaiting: "ç­‰å¾…æž¢çº½åœ°ç£…å¤æ ¸",
    cbamResetBtn: "é‡ç½®æž¢çº½åœ°ç£…é”",
    cbamConfirmBtn: "ç¡®è®¤æž¢çº½åœ°ç£…é”å®š",
    cbamScopeMetal: "CBAM é‡‘å±žé¢„å®¡èŒƒå›´",
    cbamScopeLocal: "æœ¬åœ°å…¬æ°‘ / éž CBAM æµå‘",
    cbamStatusVerifier: "å¯ä¾›è®¤è¯æ ¸æŸ¥æœºæž„å®¡æŸ¥",
    cbamStatusLocal: "æœ¬åœ°å…¬æ°‘ / éž CBAM æµå‘",
    cbamInstructionNote: "æ“ä½œè¯´æ˜Žï¼šç‚¹å‡»ä»»æ„æ‰¹æ¬¡å¡ç‰‡çš„ã€Œç¡®è®¤ã€æˆ–ã€Œé‡ç½®ã€ï¼Œæ¼”ç¤ºå›žæ”¶ç”³æŠ¥å¦‚ä½•å¿…é¡»ç»ç‹¬ç«‹æž¢çº½åœ°ç£…å¤æ ¸åŽæ‰ç”Ÿæ•ˆã€‚",
  },
};

export function useLabI18n() {
  const { locale, dir, setLocale, locales, t } = useI18n();
  return {
    locale,
    dir,
    setLocale,
    locales,
    t,
    lt: LAB_DICTIONARIES[locale] || EN_LAB,
  };
}
