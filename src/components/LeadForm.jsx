import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import { countries } from '../mockData';

/**
 * Reusable enquiry / lead-capture form.
 * Kept short on purpose (name, phone, destination) to maximise completion.
 * Props:
 *  - title, subtitle: heading text
 *  - defaultCountry: preselect a destination (e.g. on country pages)
 *  - dark: render on a dark/navy background
 *  - compact: tighter spacing for sidebars / modals
 */
const LeadForm = ({ title = 'Book Free Counselling', subtitle = 'Our expert counsellors will call you back within 24 hours.', defaultCountry = '', dark = false, compact = false }) => {
  const { toast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', email: '', country: defaultCountry });
  const [done, setDone] = useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    toast({ title: 'Request received!', description: 'Thanks! Our counsellors will contact you within 24 hours.' });
    setDone(true);
    setForm({ name: '', phone: '', email: '', country: defaultCountry });
    setTimeout(() => setDone(false), 4000);
  };

  const inputBase =
    'w-full rounded-lg px-4 py-3 text-sm outline-none transition focus:ring-2 focus:ring-blue-600/30 ' +
    (dark
      ? 'border border-white/20 bg-white/10 text-white placeholder-white/60 focus:border-white/50'
      : 'border border-gray-200 bg-gray-50 text-gray-900 focus:border-blue-600 focus:bg-white');

  return (
    <div className={dark ? 'text-white' : ''}>
      {title && <h3 className={`text-2xl font-bold ${dark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>}
      {subtitle && <p className={`mt-1 text-sm ${dark ? 'text-blue-100/80' : 'text-gray-500'}`}>{subtitle}</p>}

      {done ? (
        <div className={`mt-5 flex items-center gap-3 rounded-lg p-4 text-sm ${dark ? 'bg-white/10 text-white' : 'bg-green-50 text-green-700'}`}>
          <CheckCircle2 className="h-5 w-5 flex-shrink-0" />
          Thank you! We&rsquo;ve received your details and will be in touch shortly.
        </div>
      ) : (
        <form onSubmit={onSubmit} className={`${compact ? 'mt-4 space-y-3' : 'mt-5 space-y-4'}`}>
          <input type="text" name="name" required value={form.name} onChange={onChange} placeholder="Full Name" className={inputBase} />
          <input type="tel" name="phone" required value={form.phone} onChange={onChange} placeholder="Mobile Number" className={inputBase} />
          {!compact && (
            <input type="email" name="email" value={form.email} onChange={onChange} placeholder="Email Address (optional)" className={inputBase} />
          )}
          <select name="country" value={form.country} onChange={onChange} className={inputBase}>
            <option value="">Preferred Destination</option>
            {countries.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>
          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 hover:shadow-lg"
          >
            Get Free Counselling
            <ArrowRight className="h-5 w-5" />
          </button>
          <p className={`text-center text-xs ${dark ? 'text-blue-100/60' : 'text-gray-400'}`}>
            No spam. Your details are confidential.
          </p>
        </form>
      )}
    </div>
  );
};

export default LeadForm;
