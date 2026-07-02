import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPin } from 'lucide-react';

/**
 * Branded hero for the individual study-destination pages.
 * Presents the (transparent) country cutout as a properly-fitted,
 * contained image on a navy brand-gradient background.
 */
const DestinationHero = ({ name, image, tagline }) => (
  <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3A5E] via-[#0d4b78] to-[#0A3A5E]">
    {/* decorative glows */}
    <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />
    <div className="pointer-events-none absolute -left-10 bottom-0 h-72 w-72 rounded-full bg-pink-400/10 blur-3xl" />

    <div className="container relative mx-auto px-4 py-14 sm:py-20">
      <Link
        to="/study-destination"
        className="inline-flex items-center text-blue-100 hover:text-white mb-8 transition-colors"
      >
        <ArrowLeft className="mr-2" size={20} />
        Back to Countries
      </Link>

      <div className="grid items-center gap-10 md:grid-cols-2">
        {/* Text */}
        <div className="text-center md:text-left">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-white/15">
            <MapPin size={15} /> Study Abroad Destination
          </span>
          <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Study in {name}
          </h1>
          {tagline && (
            <p className="mt-4 mx-auto md:mx-0 max-w-xl text-lg text-blue-100/90 leading-relaxed">
              {tagline}
            </p>
          )}
          <Link
            to="/contact"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:bg-blue-700"
          >
            Book Free Counselling
          </Link>
        </div>

        {/* Country image — contained so the cutout fits cleanly */}
        <div className="flex justify-center md:justify-end">
          <div className="relative">
            <div className="absolute inset-0 scale-90 rounded-full bg-white/10 blur-2xl" />
            <img
              src={image}
              alt={`Study in ${name}`}
              className="relative h-64 w-64 object-contain drop-shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96"
              onError={(e) => (e.currentTarget.src = '/images/home/home17.png')}
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default DestinationHero;
