import React, { useMemo, useState } from 'react';
import { Award, Search, Calendar, MapPin, GraduationCap } from 'lucide-react';
import { scholarships } from '../mockData';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';

const Scholarships = () => {
  const [q, setQ] = useState('');
  const [country, setCountry] = useState('');

  const countryList = useMemo(() => [...new Set(scholarships.map((s) => s.country))].sort(), []);

  const filtered = useMemo(
    () =>
      scholarships.filter(
        (s) =>
          (!country || s.country === country) &&
          (!q ||
            s.name.toLowerCase().includes(q.toLowerCase()) ||
            s.field.toLowerCase().includes(q.toLowerCase()) ||
            s.level.toLowerCase().includes(q.toLowerCase()))
      ),
    [q, country]
  );

  return (
    <div className="min-h-screen bg-slate-50">
      <Seo description="Browse scholarships for studying abroad — by country, level and field. Vidya Overseas helps you find and apply for funding you're eligible for." />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3A5E] via-[#0d4b78] to-[#0A3A5E] py-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-white/15">
            <Award size={15} /> Funding
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">Scholarships</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/90">
            Explore scholarships by destination, level and field — then let us help you apply.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4">
        <div className="-mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:grid-cols-2">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, field or level" className="w-full rounded-lg border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm outline-none focus:border-blue-600 focus:bg-white" />
          </div>
          <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white">
            <option value="">All Countries</option>
            {countryList.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <p className="mb-6 text-sm text-gray-500">{filtered.length} scholarship{filtered.length !== 1 ? 's' : ''} found</p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((s) => (
            <div key={s.name} className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="mb-3 flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600/10 text-blue-700"><Award size={20} /></div>
                <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-bold text-green-700">{s.amount}</span>
              </div>
              <h3 className="text-lg font-bold leading-snug text-gray-900">{s.name}</h3>
              <div className="mt-3 space-y-1.5 text-sm text-gray-600">
                <p className="flex items-center gap-2"><MapPin size={14} className="text-blue-600" /> {s.country}</p>
                <p className="flex items-center gap-2"><GraduationCap size={14} className="text-blue-600" /> {s.level} &bull; {s.field}</p>
                <p className="flex items-center gap-2"><Calendar size={14} className="text-blue-600" /> Deadline: {s.deadline}</p>
              </div>
            </div>
          ))}
        </div>
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-gray-600">No scholarships match your search. Try clearing a filter.</div>
        )}

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <LeadForm title="Find scholarships you're eligible for" subtitle="Share your profile and our team will shortlist scholarships and help you apply." />
        </div>
      </div>
    </div>
  );
};

export default Scholarships;
