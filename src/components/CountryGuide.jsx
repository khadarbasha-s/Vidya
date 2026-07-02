import React from 'react';
import {
  Wallet, Home, CalendarDays, FileCheck2, Briefcase, GraduationCap,
  ClipboardList, BookOpen, CheckCircle2,
} from 'lucide-react';
import { countryGuides, partnerUniversities } from '../mockData';
import LeadForm from './LeadForm';

/**
 * Rich, conversion-focused country guide rendered from `countryGuides`.
 * Adds cost of living, intakes, exams, visa steps, work rights and a
 * lead form to each destination page. Renders nothing if no data exists
 * for the given key (page keeps its original content).
 */
const Fact = ({ icon: Icon, label, value }) => (
  <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600/10 text-blue-700">
      <Icon size={20} />
    </div>
    <div>
      <div className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</div>
      <div className="mt-0.5 text-sm font-bold text-gray-900">{value}</div>
    </div>
  </div>
);

const CountryGuide = ({ countryKey, countryName }) => {
  const g = countryGuides[countryKey];
  if (!g) return null;
  const partners = partnerUniversities[countryKey] || [];
  const name = countryName || countryKey;

  return (
    <section className="bg-gradient-to-b from-white to-slate-50 py-16">
      <div className="container mx-auto px-4">
        {/* Quick facts */}
        <div className="mb-10">
          <h2 className="mb-2 text-3xl font-bold text-gray-900">{name} at a Glance</h2>
          <p className="mb-6 max-w-2xl text-gray-600">Key numbers students and parents ask about most — costs, intakes and work rights.</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Fact icon={Wallet} label="Tuition (per year)" value={g.tuition} />
            <Fact icon={Home} label="Living cost (per year)" value={g.living} />
            <Fact icon={CalendarDays} label="Main intakes" value={g.intakes[0]} />
            <Fact icon={Briefcase} label="Work while studying" value={g.workRights} />
            <Fact icon={GraduationCap} label="Post-study work" value={g.postStudy} />
            <Fact icon={FileCheck2} label="Visa type" value={g.visa} />
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          {/* Left: details */}
          <div className="space-y-8 lg:col-span-2">
            {/* Intakes & exams */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
                  <CalendarDays className="text-blue-600" size={20} /> Intakes
                </h3>
                <ul className="space-y-2">
                  {g.intakes.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" /> {i}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-gray-900">
                  <ClipboardList className="text-blue-600" size={20} /> Tests Required
                </h3>
                <ul className="space-y-2">
                  {g.exams.map((e) => (
                    <li key={e} className="flex items-start gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 flex-shrink-0 text-green-500" /> {e}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Popular courses */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                <BookOpen className="text-blue-600" size={20} /> Popular Courses
              </h3>
              <div className="flex flex-wrap gap-2">
                {g.courses.map((c) => (
                  <span key={c} className="rounded-full bg-blue-50 px-4 py-1.5 text-sm font-medium text-blue-700">{c}</span>
                ))}
              </div>
            </div>

            {/* Visa steps */}
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                <FileCheck2 className="text-blue-600" size={20} /> {g.visa} — Step by Step
              </h3>
              <ol className="space-y-3">
                {g.visaSteps.map((s, i) => (
                  <li key={s} className="flex items-start gap-3 text-sm text-gray-700">
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#0A3A5E] text-xs font-bold text-white">{i + 1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </div>

            {/* Partner universities */}
            {partners.length > 0 && (
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-900">
                  <GraduationCap className="text-blue-600" size={20} /> Universities We Place Students In
                </h3>
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {partners.map((u) => (
                    <div key={u} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2 text-sm font-medium text-gray-800">
                      <CheckCircle2 className="h-4 w-4 flex-shrink-0 text-blue-600" /> {u}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right: sticky lead form */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-24">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-lg">
                <LeadForm
                  title={`Study in ${name}?`}
                  subtitle="Get a free, personalised plan for admissions, loans and visa."
                  defaultCountry={(countryName || '').toString()}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CountryGuide;
