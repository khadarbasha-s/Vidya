import React from 'react';
import { Handshake, Award, Globe, Users, TrendingUp, Target } from 'lucide-react';
import Seo from '../components/Seo';

const Partner = () => {
  const benefits = [
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Access to our extensive network of 500+ university partnerships worldwide'
    },
    {
      icon: Users,
      title: 'Quality Students',
      description: 'Connect with qualified and motivated students ready for international education'
    },
    {
      icon: TrendingUp,
      title: 'Growth Opportunities',
      description: 'Expand your reach and grow your institution with our support'
    },
    {
      icon: Award,
      title: 'Trusted Brand',
      description: 'Partner with a reputed consultancy with 11+ years of experience'
    },
    {
      icon: Target,
      title: 'Targeted Marketing',
      description: 'Benefit from our marketing expertise to reach the right students'
    },
    {
      icon: Handshake,
      title: 'Long-term Partnership',
      description: 'Build sustainable relationships for mutual growth and success'
    }
  ];

  return (
    <div className="min-h-screen">
      <Seo title="Partner With Us" description="Partner with Vidya Overseas — collaborate with a trusted study abroad consultancy and grow together. Explore partnership opportunities." />
      {/* Intro Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Handshake className="w-20 h-20 text-blue-600 mx-auto mb-6" />
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Grow Your Institution with Vidya
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-6">
              Vidya Overseas Consultancy has been helping students achieve their dreams of studying abroad for over 11 years. We have successfully placed 3000+ students in top universities across the globe. Partner with us to expand your reach and connect with qualified Indian students.
            </p>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our team of experienced counsellors provides personalized guidance to each student, ensuring they find the perfect match for their academic goals and aspirations. When you partner with Vidya, you gain access to a steady stream of well-prepared, motivated students.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Partner with Vidya?</h2>
            <p className="text-xl text-gray-600">Discover the advantages of becoming our partner</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-blue-600"
                >
                  <IconComponent className="w-14 h-14 text-blue-600 mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Our Track Record</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">11+</div>
              <p className="text-xl text-blue-100">Years Experience</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">3000+</div>
              <p className="text-xl text-blue-100">Students Placed</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">500+</div>
              <p className="text-xl text-blue-100">University Partners</p>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">100%</div>
              <p className="text-xl text-blue-100">Satisfaction Rate</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partnership Process */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Partnership Process</h2>
              <p className="text-xl text-gray-600">Simple steps to become our partner</p>
            </div>
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  1
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Initial Contact</h3>
                  <p className="text-gray-600">Reach out to us expressing your interest in partnership. Fill out the form or contact us directly.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  2
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Discussion & Evaluation</h3>
                  <p className="text-gray-600">We'll schedule a meeting to discuss partnership opportunities and evaluate mutual benefits.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  3
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Agreement & Onboarding</h3>
                  <p className="text-gray-600">Sign the partnership agreement and complete the onboarding process with our team.</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                  4
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Launch & Growth</h3>
                  <p className="text-gray-600">Start receiving qualified student applications and grow together with ongoing support.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Partner with Us?
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Join our network of 500+ university partners and start receiving quality student applications today
            </p>
            <a
              href="/contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-4 rounded-full font-semibold text-lg transition-all duration-200 hover:scale-105 inline-block"
            >
              BECOME A PARTNER
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Partner;