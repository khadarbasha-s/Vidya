import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { accreditations } from '../mockData';

/**
 * Accreditation / membership trust strip.
 * Uses styled placeholder badges. Swap each badge for the official logo
 * (e.g. British Council, ICEF, AIRC) once the image assets are available.
 */
const TrustBadges = ({ heading = 'Accredited & Trusted' }) => (
  <section className="border-y border-slate-200 bg-white py-10">
    <div className="container mx-auto px-4">
      <p className="mb-6 text-center text-xs font-semibold uppercase tracking-widest text-slate-500">
        {heading}
      </p>
      <div className="flex flex-wrap items-stretch justify-center gap-4">
        {accreditations.map((a) => (
          <div
            key={a.name}
            className="flex min-w-[150px] flex-1 max-w-[220px] items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 transition hover:border-blue-300 hover:shadow-sm"
          >
            <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-[#0A3A5E] text-white">
              <ShieldCheck size={20} />
            </div>
            <div className="leading-tight">
              <div className="text-sm font-bold text-gray-900">{a.name}</div>
              <div className="text-xs text-gray-500">{a.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TrustBadges;
