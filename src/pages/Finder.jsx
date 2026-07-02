import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, GraduationCap, BookOpen, MapPin, ArrowRight } from 'lucide-react';
import { countries, countryGuides, partnerUniversities } from '../mockData';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';

const LEVELS = ['Bachelors', 'Masters', 'MBA', 'PhD', 'Diploma'];

const Finder = () => {
  const [country, setCountry] = useState('');
  const [level, setLevel] = useState('');
  const [field, setField] = useState('');

  // build list of (country, university, courses) matching filters
  const results = useMemo(() => {
    return countries
      .filter((c) => countryGuides[c.id])
      .filter((c) => !country || c.id === country)
      .map((c) => {
        const g = countryGuides[c.id];
        const unis = partnerUniversities[c.id] || [];
        const courses = field
          ? g.courses.filter((co) => co.toLowerCase().includes(field.toLowerCase()))
          : g.courses;
        return { country: c, guide: g, unis, courses };
      })
      .filter((r) => !field || r.courses.length > 0);
  }, [country, level, field]);

  return (
    <div className="min-h-screen bg-slate-50">
      <Seo description="Find the right university and course abroad with Vidya Overseas' free University & Course Finder. Filter by destination, study level and field of interest." />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3A5E] via-[#0d4b78] to-[#0A3A5E] py-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-white/15">
            <Search size={15} /> Free Tool
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">University &amp; Course Finder</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/90">
            Tell us what you want to study and where. We&rsquo;ll match you with partner universities and popular courses.
          </p>
        </div>
      </section>

      {/* Filters */}
      <div className="container mx-auto px-4">
        <div className="-mt-8 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-lg sm:grid-cols-3">
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Destination</label>
            <select value={country} onChange={(e) => setCountry(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white">
              <option value="">All Destinations</option>
              {countries.filter((c) => countryGuides[c.id]).map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Study Level</label>
            <select value={level} onChange={(e) => setLevel(e.target.value)} className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white">
              <option value="">Any Level</option>
              {LEVELS.map((l) => <option key={l} value={l}>{l}</option>)}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500">Field of Interest</label>
            <input value={field} onChange={(e) => setField(e.target.value)} placeholder="e.g. Computer, Business, Nursing" className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white" />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-12">
        <p className="mb-6 text-sm text-gray-500">
          Showing {results.length} matching destination{results.length !== 1 ? 's' : ''}
          {level ? ` for ${level}` : ''}{field ? ` in "${field}"` : ''}.
        </p>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-gray-600">
            No matches for that field. Try a broader term, or{' '}
            <Link to="/contact" className="font-semibold text-blue-600">talk to a counsellor</Link>.
          </div>
        ) : (
          <div className="grid gap-6 lg:grid-cols-2">
            {results.map(({ country: c, courses, unis }) => (
              <div key={c.id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                <div className="mb-4 flex items-center gap-3">
                  <img src={c.image} alt={c.name} className="h-12 w-12 object-contain" onError={(e) => (e.currentTarget.style.display = 'none')} />
                  <div>
                    <h3 className="flex items-center gap-1 text-xl font-bold text-gray-900">
                      <MapPin size={16} className="text-blue-600" /> {c.name}
                    </h3>
                  </div>
                </div>

                <div className="mb-4">
                  <p className="mb-2 flex items-center gap-1 text-sm font-semibold text-gray-700"><BookOpen size={15} className="text-blue-600" /> Popular courses</p>
                  <div className="flex flex-wrap gap-2">
                    {courses.slice(0, 6).map((co) => (
                      <span key={co} className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">{co}</span>
                    ))}
                  </div>
                </div>

                {unis.length > 0 && (
                  <div className="mb-4">
                    <p className="mb-2 flex items-center gap-1 text-sm font-semibold text-gray-700"><GraduationCap size={15} className="text-blue-600" /> Partner universities</p>
                    <ul className="space-y-1 text-sm text-gray-600">
                      {unis.slice(0, 4).map((u) => <li key={u}>• {u}</li>)}
                    </ul>
                  </div>
                )}

                <Link to={`/country/${c.id}`} className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:gap-2">
                  View full {c.name} guide <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lead form */}
      <section className="bg-white py-14">
        <div className="container mx-auto max-w-2xl px-4">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <LeadForm title="Not sure which course fits you?" subtitle="Get a free shortlist tailored to your profile, budget and goals." />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Finder;
