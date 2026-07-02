import React from 'react';
import { GraduationCap } from 'lucide-react';
import { partnerUniversities } from '../mockData';

/**
 * University-partner wall. Builds trust by showing the institutions Vidya
 * works with. Pass a `country` id to show that country's partners only;
 * otherwise a curated cross-country selection is shown.
 * Names render as styled cards (text logos). Replace with official logo
 * images in /public/images/partners when available.
 */
const PartnerUniversities = ({ country, title, subtitle }) => {
  let list = [];
  if (country && partnerUniversities[country]) {
    list = partnerUniversities[country];
  } else {
    // curated mix across destinations
    Object.values(partnerUniversities).forEach((arr) => list.push(...arr.slice(0, 2)));
  }

  if (!list.length) return null;

  return (
    <section className="bg-white py-14">
      <div className="container mx-auto px-4">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-gray-900">{title || 'Our University Partners'}</h2>
          <p className="mx-auto mt-3 max-w-2xl text-gray-600">
            {subtitle || 'We place students into trusted institutions across the world. Here are some of the universities we work with.'}
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {list.map((name) => (
            <div
              key={name}
              className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 transition hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-md"
            >
              <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-700">
                <GraduationCap size={20} />
              </div>
              <span className="text-sm font-semibold leading-tight text-gray-800">{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnerUniversities;
