'use client';

import React from 'react';

export default function KioskMrvBridgeBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <div className="rounded-2xl border border-slate-800 bg-[#0a0c10] p-5 text-slate-100 shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber-400">
              APP 01 &harr; APP 02 &harr; APP 03 &bull; CLOSED-LOOP ACCRA FIELD ARCHITECTURE
            </p>
            <h2 className="mt-1 text-base font-bold tracking-tight text-white sm:text-lg">
              Smoke, Cooling &amp; Briquettes Commercial Kiosk MRV + EPR / CBAM Split
            </h2>
          </div>
          <div className="flex flex-wrap gap-2 font-mono text-[11px] font-bold">
            <a
              href="https://carboniq-edge.vercel.app"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-orange-500/50 bg-orange-500/15 px-3 py-1.5 text-orange-300 hover:bg-orange-500/25"
            >
              CarbonIQ Edge &rarr;
            </a>
            <a
              href="https://eco-cycle-app-iota.vercel.app/scan"
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-sky-500/40 bg-sky-500/10 px-3 py-1.5 text-sky-300 hover:bg-sky-500/20"
            >
              EcoCycle Scanner &rarr;
            </a>
          </div>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-3 font-mono">
          <div className="rounded-xl border border-slate-800 bg-[#11141b] p-4">
            <p className="text-[10px] font-bold uppercase text-amber-400">1. Old Fadama Briquettes</p>
            <p className="mt-1.5 text-sm font-bold text-white">COCONUT_HUSK_DRY &rarr; Grill Fuel</p>
            <p className="mt-1 font-sans text-xs text-slate-400">
              Stage-2 HX711 weighbridge lock verifies dry coconut-husk diversion before unlocking clean-fuel credits.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#11141b] p-4">
            <p className="text-[10px] font-bold uppercase text-cyan-400">2. Dual-Relay Smoke &amp; Cooling</p>
            <p className="mt-1.5 text-sm font-bold text-white">Relay 1 Extract + Relay 2 VPP</p>
            <p className="mt-1 font-sans text-xs text-slate-400">
              ACS712 fan watchdog guards SLCP smoke credits while midday solar pre-cooling cuts 20:00 GMT chiller peak (-0.56 kg/kWh).
            </p>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#11141b] p-4">
            <p className="text-[10px] font-bold uppercase text-sky-400">3. Strict EPR vs. CBAM Boundary</p>
            <p className="mt-1.5 text-sm font-bold text-white">GS1 603 PET &ne; EU CBAM Metals</p>
            <p className="mt-1 font-sans text-xs text-slate-400">
              Offline O(1) GS1 603 barcodes &amp; MIL leaf/plastic audits feed domestic EPR; ferrous/aluminium scrap stays isolated for EU CBAM.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}