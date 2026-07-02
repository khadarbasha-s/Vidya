import React from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { faqs } from '../mockData';
import { HelpCircle, MessageCircle, Phone, ChevronRight } from 'lucide-react';
import Seo from '../components/Seo';

const FAQ = () => {
  return (
    <div
        className="min-h-screen"
        style={{
          backgroundImage: 'url(/images/Faq.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'left top',
          backgroundRepeat: 'no-repeat',
          backgroundAttachment: 'fixed',
        }}
      >
        <Seo title="FAQ" description="Answers to common questions about studying abroad — admissions, visas, education loans, and Vidya Overseas services." />

      {/* ── Hero Section ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden" style={{ minHeight: '480px' }}>
        {/* subtle right-side overlay so text stays readable */}
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to right, transparent 30%, rgba(255,255,255,0.35) 55%, rgba(255,255,255,0.55) 100%)',
          }}
        />

        {/* Right-side content */}
        <div className="relative z-10 container mx-auto px-4 flex items-center py-20">
          <div className="ml-auto w-full md:w-1/2">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-blue-100 text-blue-700 text-sm font-semibold px-4 py-1.5 rounded-full mb-5">
              <HelpCircle className="w-4 h-4" />
              Help Centre
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-4">
              Frequently Asked<br />
              <span className="text-blue-600">Questions</span>
            </h1>

            <p className="text-lg text-gray-700 mb-8 max-w-lg">
              Everything you need to know about studying abroad, visa applications,
              and how Vidya supports you every step of the way.
            </p>

            {/* Quick stats */}
            <div className="flex flex-wrap gap-8">
              {[
                { value: '50+',   label: 'FAQs Answered' },
                { value: '3000+', label: 'Students Helped' },
                { value: '11+',   label: 'Countries' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="text-3xl font-extrabold text-blue-600">{value}</div>
                  <div className="text-sm text-gray-600 mt-0.5">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── FAQ Accordion ─────────────────────────────────────────── */}
      <section className="py-16" >
        <div className="container mx-auto px-4">

          {/* Section heading */}
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              Common Questions Answered
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-base">
              At the heart of our commitment to providing exceptional study-abroad solutions.
            </p>
            <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-blue-500" />
          </div>

          {/* Accordion cards */}
          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="bg-white rounded-2xl border border-gray-200 hover:border-blue-400 shadow-sm hover:shadow-md transition-all px-6"
                >
                  <AccordionTrigger className="text-left font-semibold text-gray-800 hover:text-blue-600 py-5 gap-3">
                    <span className="flex items-center gap-3">
                      <span className="flex-shrink-0 w-7 h-7 rounded-full bg-blue-600 text-white text-xs flex items-center justify-center font-bold">
                        {index + 1}
                      </span>
                      {faq.question}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed pb-5 pl-10 text-[15px]">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ── Still Have Questions CTA ──────────────────────────────── */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <MessageCircle className="w-12 h-12 text-blue-200 mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Still Have Questions?
            </h2>
            <p className="text-blue-100 text-lg mb-8">
              Our expert counsellors are available to guide you through every step of your study-abroad journey.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 bg-white text-blue-700 hover:bg-blue-50 px-10 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105 shadow-md"
              >
                Contact Us Today <ChevronRight className="w-4 h-4" />
              </a>
              <a
                href="tel:+919603183999"
                className="inline-flex items-center gap-2 border-2 border-white text-white hover:bg-white hover:text-blue-700 px-10 py-4 rounded-full font-semibold text-base transition-all duration-200 hover:scale-105"
              >
                <Phone className="w-4 h-4" /> Call Now
              </a>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default FAQ;