import React from 'react';
import { Link } from 'react-router-dom';
import { countries } from '../mockData';
import Seo from '../components/Seo';

const StudyDestination = () => {
  return (
    <div
      className="min-h-screen overflow-hidden bg-cover bg-center bg-no-repeat"
      style={{
        backgroundImage:
          "linear-gradient(rgba(238,244,255,0.58), rgba(246,249,255,0.68)), url('/images/destination_background.png')"
      }}
    >
      <Seo title="Study Destinations" description="Explore top study abroad destinations with Vidya Overseas — USA, UK, Canada, Australia, New Zealand, Ireland, Singapore, and Dubai." />
      {/* Full-Width Hero */}
      <section
        className="relative h-[440px] sm:h-[830px] w-full overflow-hidden bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/destination_herosection.png')" }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-transparent" />
        <div className="pointer-events-none absolute inset-0 opacity-45 [background-image:radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.25),transparent_35%),radial-gradient(circle_at_80%_16%,rgba(191,219,254,0.2),transparent_34%)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-2 bg-gradient-to-t from-[#edf4ff]/90 to-transparent" />
         <div className="absolute inset-0 flex items-end justify-center px-6 pb-8 sm:pb-24">
          <div className="max-w-4xl rounded-2xl bg-black/28 px-6 py-5 text-center">
            <h1 className="text-4xl sm:text-5xl font-bold text-black">
              Find Your Perfect Study Destination
            </h1>
            <p className="mx-auto mt-8 max-w-2xl text-xl sm:text-2xl font-semibold text-black">
              Choosing the right country is one of the most important decisions you&apos;ll make. We help you evaluate
              destinations based on quality of education, career opportunities, cost of living, and cultural fit.
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-14">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-3">Explore Destinations</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {countries.map((country) => (
              <Link
                key={country.id}
                to={`/country/${country.id}`}
                className="group overflow-hidden rounded-2xl border border-white/80 bg-white/70 shadow-[0_10px_24px_rgba(30,64,175,0.12)] backdrop-blur-md transition hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(76,29,149,0.18)]"
              >
                <div className="h-48 overflow-hidden bg-slate-100">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    onError={(e) => (e.currentTarget.src = '/images/home/home17.png')}
                  />
                </div>
                <div className="from-blue-50 to-white p-6">
                  <h4 className="mb-1 text-xl font-bold text-slate-900 transition-colors group-hover:text-blue-600">
                    Study in {country.name}
                  </h4>
                  <p className="text-sm text-slate-600">{country.description}</p>
                </div>
              </Link>
            ))}
            <div className="group bg-white border-2 border-gray-200 rounded-lg overflow-hidden hover:border-blue-500 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
              <div className="h-48 overflow-hidden bg-slate-50">
                <img
                  src="/images/home/home17.png"
                  alt="Many more destinations"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-6 bg-gradient-to-br from-blue-50 to-white">
                <h4 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
                  Many More
                </h4>
                <p className="text-gray-600 text-sm">More countries and destinations available.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14">
        <div className="container mx-auto px-4 text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900">Need Help Choosing Your Destination?</h2>
          <p className="mx-auto mb-6 max-w-2xl text-lg text-slate-700">Our expert counsellors will guide you based on your goals and preferences.</p>
          <Link
            to="/contact"
            className="inline-block rounded-full bg-gradient-to-r from-blue-700 to-violet-600 px-10 py-3 text-lg font-semibold text-white transition hover:-translate-y-0.5"
          >
            Get Free Consultation
          </Link>
        </div>
      </section>
    </div>
  );
};

export default StudyDestination;