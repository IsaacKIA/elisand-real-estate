import Image from "next/image";

export function DiasporaReportPreview() {
  return (
    <div className="bg-white border border-slate-900/15 shadow-[0_24px_60px_rgba(7,21,68,0.08)]">
      {/* Printed Engineering Dossier Header */}
      <div className="px-6 py-5 border-b border-slate-200 flex items-center justify-between gap-4 bg-surface">
        <div>
          <p className="text-[10px] uppercase tracking-[0.22em] text-slate-500 font-semibold">
            Elisand Site Progress Sheet · Sample
          </p>
          <p className="font-serif text-lg font-medium text-navy-950 mt-0.5">
            Stage 02 (Shell & Ring Beam) · Week 6
          </p>
        </div>
        <span className="text-[11px] uppercase tracking-[0.16em] font-semibold text-teal-700 border border-teal-700/30 px-2.5 py-1">
          On Schedule
        </span>
      </div>

      {/* Crisp Documentary Photo Pair */}
      <div className="grid grid-cols-2 gap-px bg-slate-200 border-b border-slate-200">
        <div className="relative h-44 bg-surface">
          <Image
            src="/images/site-supervision.jpg"
            alt="Engineer reviewing plans on site"
            fill
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-navy-950/85 text-white text-[10px] uppercase tracking-wider">
            Site Inspection
          </span>
        </div>
        <div className="relative h-44 bg-surface">
          <Image
            src="/images/blocks-materials.jpg"
            alt="Cured sandcrete blocks on site"
            fill
            className="object-cover"
          />
          <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 bg-navy-950/85 text-white text-[10px] uppercase tracking-wider">
            Cured Block Delivery
          </span>
        </div>
      </div>

      {/* Clean Ledger Rows */}
      <div className="p-6 divide-y divide-slate-200/80 text-sm">
        <div className="pb-3.5 flex items-center justify-between">
          <span className="text-slate-500">Stage Completion</span>
          <span className="font-semibold text-navy-950">Shell 100% Signed Off</span>
        </div>
        <div className="py-3.5 flex items-center justify-between">
          <span className="text-slate-500">Written Variation Orders</span>
          <span className="font-semibold text-teal-700">0 Unapproved Extras</span>
        </div>
        <div className="pt-3.5">
          <p className="text-[10px] uppercase tracking-[0.18em] text-crimson-600 font-semibold mb-1">
            Client Decision Needed Before Stage 03
          </p>
          <p className="text-slate-700 leading-relaxed text-xs sm:text-sm">
            Confirm roofing sheet colour by Friday so timber and sheets are locked at
            this month’s quoted rate.
          </p>
        </div>
      </div>
    </div>
  );
}
