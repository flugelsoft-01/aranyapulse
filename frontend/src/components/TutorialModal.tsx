"use client";

import React from "react";
import { X, BookOpen, Map, ClipboardCheck, Settings, FileText } from "lucide-react";

interface TutorialModalProps {
  open: boolean;
  onClose: () => void;
}

export default function TutorialModal({ open, onClose }: TutorialModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="tutorial-modal-title"
    >
      <div className="w-full max-w-2xl rounded-xl border border-[#1e3328] bg-[#101b15] p-6 shadow-2xl my-8 space-y-4">
        <div className="flex items-center justify-between border-b border-[#1e3328] pb-3">
          <div className="flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <div>
              <h2 id="tutorial-modal-title" className="text-base font-bold text-emerald-50">
                How AranyaPulse Works &amp; User Tutorial
              </h2>
              <p className="text-xs text-emerald-200/70">
                NESFIC-D-15 · Forest &amp; Tree Plantation Growth, Biomass &amp; Carbon MRV
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tutorial"
            className="p-1.5 rounded-lg text-emerald-200/70 hover:bg-[#1e3328] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-3 text-xs leading-relaxed text-emerald-100/90">
          <div className="rounded-lg border border-[#1e3328] bg-[#09110d] p-3">
            <h3 className="font-bold text-emerald-300 mb-1">What This Application Does</h3>
            <p>
              <strong>AranyaPulse</strong> unifies satellite remote sensing (Sentinel-1 SAR + Sentinel-2 optical fusion),
              FSI/IPCC allometric biomass &amp; carbon modeling, and mobile field ground-truthing into one platform for
              Assam&apos;s Forest Department and ASSAC. It bridges monsoon cloud blindspots and turns raw plantation
              boundaries into audit-ready carbon (tCO2e) ledgers.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#1e3328] bg-[#09110d] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <Map className="w-3.5 h-3.5" /> 1. Explore GIS Map &amp; Charts
              </div>
              <p className="text-emerald-200/80">
                Switch layers (<strong>SAR-Fused NDVI</strong>, <strong>Biomass AGB</strong>,{" "}
                <strong>Canopy Height</strong>, <strong>Mortality Alerts</strong>) and click any Assam plantation block
                to inspect 24-month growth and carbon trajectories.
              </p>
            </div>

            <div className="rounded-lg border border-[#1e3328] bg-[#09110d] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <ClipboardCheck className="w-3.5 h-3.5" /> 2. Log Field Ground-Truthing
              </div>
              <p className="text-emerald-200/80">
                Select a flagged block (e.g., <code>ASM-NM-03</code>) and click{" "}
                <strong>Log Ground-Truth Verification</strong> to submit DBH, height, survival %, and photo evidence—instantly
                recalibrating AGB and narrowing confidence intervals.
              </p>
            </div>

            <div className="rounded-lg border border-[#1e3328] bg-[#09110d] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <Settings className="w-3.5 h-3.5" /> 3. Govern via Admin Console
              </div>
              <p className="text-emerald-200/80">
                Use the <strong>Role Switcher</strong> and <strong>Admin Console</strong> tab to manage RBAC officers,
                update species wood density (ρ), tune alert thresholds, trigger EO refreshes, and batch-approve DFO logs.
              </p>
            </div>

            <div className="rounded-lg border border-[#1e3328] bg-[#09110d] p-3 space-y-1">
              <div className="flex items-center gap-1.5 font-bold text-emerald-300">
                <FileText className="w-3.5 h-3.5" /> 4. Export MRV &amp; Copy Proposal
              </div>
              <p className="text-emerald-200/80">
                Click <strong>Export MRV / Proof PDF</strong> for a printable carbon dossier, or open{" "}
                <strong>Proposal Copy</strong> to copy markup-free sections into the NESFIC submission portal.
              </p>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-2 border-t border-[#1e3328]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-emerald-500 text-slate-950 text-xs font-bold hover:bg-emerald-400 cursor-pointer"
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
