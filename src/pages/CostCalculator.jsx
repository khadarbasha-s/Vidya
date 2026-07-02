import React, { useMemo, useState } from 'react';
import { Calculator, Wallet, Home, Plane, TrendingUp } from 'lucide-react';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';

// Rough indicative annual figures in INR (lakhs) for a first estimate only.
// These are starting points — actual costs vary by university & city.
const PRESETS = {
  USA: { tuition: 2200000, living: 1100000 },
  UK: { tuition: 1900000, living: 1000000 },
  Canada: { tuition: 1500000, living: 850000 },
  Australia: { tuition: 1800000, living: 1200000 },
  Ireland: { tuition: 1600000, living: 900000 },
  'New Zealand': { tuition: 1500000, living: 900000 },
  Germany: { tuition: 300000, living: 800000 },
  Singapore: { tuition: 1700000, living: 750000 },
  Dubai: { tuition: 1200000, living: 850000 },
};

const inr = (n) => '\u20B9' + Math.round(n).toLocaleString('en-IN');

const CostCalculator = () => {
  const [dest, setDest] = useState('USA');
  const [tuition, setTuition] = useState(PRESETS.USA.tuition);
  const [living, setLiving] = useState(PRESETS.USA.living);
  const [years, setYears] = useState(2);
  const [travel, setTravel] = useState(150000);

  const [loanAmount, setLoanAmount] = useState(2500000);
  const [rate, setRate] = useState(10.5);
  const [tenure, setTenure] = useState(7);

  const onDest = (e) => {
    const v = e.target.value;
    setDest(v);
    if (PRESETS[v]) {
      setTuition(PRESETS[v].tuition);
      setLiving(PRESETS[v].living);
    }
  };

  const total = useMemo(() => Number(tuition) * Number(years) + Number(living) * Number(years) + Number(travel), [tuition, living, years, travel]);

  const emi = useMemo(() => {
    const P = Number(loanAmount);
    const r = Number(rate) / 12 / 100;
    const n = Number(tenure) * 12;
    if (!P || !r || !n) return 0;
    const e = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    return e;
  }, [loanAmount, rate, tenure]);

  const totalRepay = emi * tenure * 12;

  const field = 'w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none focus:border-blue-600 focus:bg-white';
  const label = 'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-500';

  return (
    <div className="min-h-screen bg-slate-50">
      <Seo description="Estimate the total cost of studying abroad and your education-loan EMI with Vidya Overseas' free cost & loan calculator." />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3A5E] via-[#0d4b78] to-[#0A3A5E] py-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-white/15">
            <Calculator size={15} /> Free Tool
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">Cost &amp; Loan Calculator</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/90">
            Get a quick estimate of your total study-abroad budget and monthly loan EMI.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Cost estimator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-gray-900"><Wallet className="text-blue-600" /> Total Cost Estimator</h2>
            <div className="space-y-4">
              <div>
                <label className={label}>Destination</label>
                <select value={dest} onChange={onDest} className={field}>
                  {Object.keys(PRESETS).map((k) => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={label}>Tuition / year (₹)</label>
                  <input type="number" value={tuition} onChange={(e) => setTuition(e.target.value)} className={field} />
                </div>
                <div>
                  <label className={label}>Living / year (₹)</label>
                  <input type="number" value={living} onChange={(e) => setLiving(e.target.value)} className={field} />
                </div>
                <div>
                  <label className={label}>Course duration (years)</label>
                  <input type="number" min="1" max="6" value={years} onChange={(e) => setYears(e.target.value)} className={field} />
                </div>
                <div>
                  <label className={label}>Travel & one-time (₹)</label>
                  <input type="number" value={travel} onChange={(e) => setTravel(e.target.value)} className={field} />
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-gradient-to-br from-[#0A3A5E] to-[#0d4b78] p-5 text-white">
              <div className="flex items-center justify-between text-sm text-blue-100"><span className="flex items-center gap-1"><Home size={14} /> Living ({years} yr)</span><span>{inr(living * years)}</span></div>
              <div className="mt-1 flex items-center justify-between text-sm text-blue-100"><span className="flex items-center gap-1"><Wallet size={14} /> Tuition ({years} yr)</span><span>{inr(tuition * years)}</span></div>
              <div className="mt-1 flex items-center justify-between text-sm text-blue-100"><span className="flex items-center gap-1"><Plane size={14} /> Travel & one-time</span><span>{inr(travel)}</span></div>
              <div className="mt-3 border-t border-white/20 pt-3">
                <div className="text-xs uppercase tracking-wide text-blue-200">Estimated total</div>
                <div className="text-3xl font-extrabold">{inr(total)}</div>
              </div>
            </div>
          </div>

          {/* Loan EMI */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="mb-5 flex items-center gap-2 text-2xl font-bold text-gray-900"><TrendingUp className="text-blue-600" /> Education Loan EMI</h2>
            <div className="space-y-4">
              <div>
                <label className={label}>Loan amount (₹)</label>
                <input type="number" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} className={field} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className={label}>Interest rate (% p.a.)</label>
                  <input type="number" step="0.1" value={rate} onChange={(e) => setRate(e.target.value)} className={field} />
                </div>
                <div>
                  <label className={label}>Tenure (years)</label>
                  <input type="number" min="1" max="15" value={tenure} onChange={(e) => setTenure(e.target.value)} className={field} />
                </div>
              </div>
            </div>
            <div className="mt-6 rounded-xl bg-blue-600 p-5 text-white">
              <div className="text-xs uppercase tracking-wide text-blue-100">Monthly EMI</div>
              <div className="text-3xl font-extrabold">{inr(emi)}</div>
              <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-3 text-sm text-blue-100">
                <span>Total repayment</span><span>{inr(totalRepay)}</span>
              </div>
              <div className="mt-1 flex items-center justify-between text-sm text-blue-100">
                <span>Total interest</span><span>{inr(totalRepay - loanAmount)}</span>
              </div>
            </div>
            <p className="mt-3 text-xs text-gray-400">Indicative only. Vidya partners with multiple banks — talk to us for the best rate.</p>
          </div>
        </div>

        {/* Lead form */}
        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <LeadForm title="Want help arranging your education loan?" subtitle="Our team works with leading banks to get you fast approval at competitive rates." />
        </div>
      </div>
    </div>
  );
};

export default CostCalculator;
