import React from 'react';
import { Link } from 'react-router-dom';
import { countries } from '../mockData';
import { MapPin, Plane, GraduationCap } from 'lucide-react';

const Country = () => {
  return (
    <div className="min-h-screen">
      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Make Your Choice for the Preferred Nation
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Choosing the ideal destination for immigration is a pivotal decision that can shape the trajectory of your life. Our professional counsellors will help you choose the best country based on your academic goals, budget, and future plans. We guide you on university options, living costs, safety, culture, and language comfort.
            </p>
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {countries.map((country) => (
              <Link
                key={country.id}
                to={`/country/${country.id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={country.image}
                    alt={country.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <h3 className="text-2xl font-bold text-white mb-2">
                      Study in {country.name}
                    </h3>
                  </div>
                </div>
                <div className="p-6 bg-gradient-to-br from-blue-50 to-white">
                  <p className="text-gray-700 leading-relaxed">{country.description}</p>
                  <div className="mt-4 flex items-center text-blue-600 font-semibold group-hover:text-blue-700">
                    <span>Learn More</span>
                    <Plane className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-8 text-center">
              Why Choose Us for Your Study Destination?
            </h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Expert Guidance</h3>
                <p className="text-gray-600">
                  Our counsellors have in-depth knowledge of universities and admission processes worldwide
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">500+ University Partnerships</h3>
                <p className="text-gray-600">
                  Direct partnerships with top universities for faster admissions
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Plane className="w-10 h-10 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">End-to-End Support</h3>
                <p className="text-gray-600">
                  From university selection to visa approval and beyond
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Not Sure Which Country to Choose?</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Book a free consultation with our expert advisors to find the perfect study destination for you
          </p>
          <Link
            to="/contact"
            className="bg-pink-600 hover:bg-pink-700 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:scale-105 inline-block"
          >
            BOOK FREE CONSULTATION
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Country;