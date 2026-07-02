import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { countries } from '../../mockData';
import { ArrowLeft, CheckCircle, Globe, DollarSign, Briefcase, GraduationCap, MapPin } from 'lucide-react';
import CountryGuide from '../../components/CountryGuide';

const CountryDetail = () => {
  const { id } = useParams();
  const country = countries.find(c => c.id === id);

  if (!country) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Country Not Found</h1>
          <Link to="/country" className="text-blue-600 hover:text-blue-700 font-semibold">
            Back to Countries
          </Link>
        </div>
      </div>
    );
  }

  const benefits = [
    { icon: GraduationCap, title: 'Top Universities', description: 'World-class education institutions' },
    { icon: DollarSign, title: 'Scholarships Available', description: 'Financial aid opportunities' },
    { icon: Briefcase, title: 'Work Opportunities', description: 'Part-time and post-study work options' },
    { icon: Globe, title: 'Global Recognition', description: 'Internationally recognized degrees' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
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
                Study in {country.name}
              </h1>
              <p className="mt-4 mx-auto md:mx-0 max-w-xl text-lg text-blue-100/90 leading-relaxed">
                {country.description}
              </p>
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
                  src={country.image}
                  alt={`Study in ${country.name}`}
                  className="relative h-64 w-64 object-contain drop-shadow-2xl sm:h-80 sm:w-80 lg:h-96 lg:w-96"
                  onError={(e) => (e.currentTarget.src = '/images/home/home17.png')}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
            Why Study in {country.name}?
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <IconComponent className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{benefit.title}</h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Details Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-xl p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About Studying in {country.name}</h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {country.name} is one of the most popular study destinations for international students. The country offers world-class education, diverse cultural experiences, and excellent career opportunities after graduation.
              </p>
              
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Key Highlights</h3>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Globally recognized universities with high academic standards</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Wide range of programs and specializations available</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Opportunities for part-time work during studies</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Post-study work visa options for international graduates</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-6 h-6 text-green-500 mr-3 flex-shrink-0 mt-1" />
                  <span className="text-gray-700">Scholarship opportunities for eligible students</span>
                </li>
              </ul>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">Admission Requirements</h3>
              <p className="text-gray-700 leading-relaxed mb-6">
                Requirements vary by university and program, but generally include academic transcripts, language proficiency tests (IELTS/TOEFL), letters of recommendation, statement of purpose, and proof of financial support. Our expert counsellors will guide you through the specific requirements for your chosen program.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Country Guide */}
      <CountryGuide countryKey={country.id} countryName={country.name} />

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Study in {country.name}?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Get personalized guidance from our expert counsellors to make your dream a reality
          </p>
          <Link
            to="/contact"
            className="bg-white text-blue-700 hover:bg-blue-50 px-12 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:scale-105 inline-block"
          >
            BOOK FREE COUNSELLING
          </Link>
        </div>
      </section>
    </div>
  );
};

export default CountryDetail;