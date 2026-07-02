import React, { useState, useEffect } from 'react';
import { MessageSquareText, X } from 'lucide-react';
import LeadForm from './LeadForm';

/**
 * Persistent floating "Free Counselling" button shown on every page.
 * Opens a modal containing the short lead form. Sits just above the
 * existing WhatsApp button so both are reachable on every screen.
 */
const EnquiryFab = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-[#0A3A5E] px-5 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#0d4b78]"
        aria-label="Book free counselling"
      >
        <MessageSquareText size={20} />
        <span className="hidden sm:inline">Free Counselling</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">
            <button
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-full p-1 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <LeadForm
              title="Talk to a Counsellor — Free"
              subtitle="Tell us a little about you and we'll guide you from country choice to visa."
            />
          </div>
        </div>
      )}
    </>
  );
};

export default EnquiryFab;
