import React from 'react';
import { Award, Target, Heart, Users, CheckCircle } from 'lucide-react';
import Seo from '../components/Seo';

const About = () => {
  const services = [
    'Free Career Counselling',
    'University Shortlisting',
    'SOP, LOM & Application Preparation',
    'Visa Documentation',
    'Visa Interview Training',
    'Scholarship Guidance',
    'Pre-Departure Support',
    'Post-Arrival Assistance'
  ];

  const values = [
    { icon: Award, title: 'Wide program options', description: 'Access to diverse programs worldwide' },
    { icon: Target, title: 'Direct pathways to top universities', description: 'Strong partnerships with leading institutions' },
    { icon: Users, title: 'Priority admission support', description: 'Dedicated assistance throughout the process' },
    { icon: Heart, title: 'Exclusive scholarships', description: 'Access to scholarship opportunities' },
    { icon: CheckCircle, title: 'Personalised course selection', description: 'Tailored guidance for your goals' },
    { icon: CheckCircle, title: 'Comprehensive Visa & Pre-Departure Guidance', description: 'Complete support until you depart' }
  ];

  return (
    <div className="min-h-screen">
      <Seo title="About Us" description="Learn about Vidya Overseas — our mission, values, and team of expert study abroad counsellors helping students reach top universities worldwide." />
      {/* Your Visa Success Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                Your Visa Success Story Starts Here
              </h2>
              <h3 className="text-2xl font-semibold text-blue-600 mb-4">
                Welcome to Vidya Overseas
              </h3>
              <h4 className="text-xl font-semibold text-gray-800 mb-4">
                Study Abroad Consultants You Can Trust
              </h4>
              <p className="text-gray-700 leading-relaxed mb-4">
                At Vidya Overseas, we are passionate about your visa success and about helping you achieve your dreams of studying abroad. We feel that no student should be denied access to a world-class education because of financial constraints. That's why we offer affordable visa options that eliminate economic barriers to your path.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We don't just process applications, we build relationships. We're here to guide you, support you, and celebrate your success every step of the way.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1773212902284-9ee79cc66efc"
                alt="Students"
                className="rounded-lg shadow-lg w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1654163601023-88f6ba22b2c7"
                alt="Passport"
                className="rounded-lg shadow-lg w-full h-48 object-cover"
              />
              <img
                src="https://images.unsplash.com/photo-1714976694543-e32de3f43d73"
                alt="Consultation"
                className="rounded-lg shadow-lg w-full h-48 object-cover col-span-2"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-xl p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="md:w-1/3">
                  <img
                    src="https://immitrics.com/wp-content/uploads/2024/04/jayanth-reddy-kasireddy.png"
                    alt="Founder"
                    className="rounded-lg shadow-lg w-full"
                  />
                </div>
                <div className="md:w-2/3">
                  <h2 className="text-3xl font-bold text-gray-900 mb-2">
                    Mr. Kasireddy Jayanth Reddy
                  </h2>
                  <p className="text-xl text-blue-600 mb-4">Founder & Managing Director</p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    <strong>Mr Kasireddy Jayanth Reddy</strong> is the Founder & Managing Director of Vidya Overseas Consultancy LLP. He is an Australian alumnus with more than 11 years of experience in the overseas education industry.
                  </p>
                  <p className="text-gray-700 leading-relaxed mb-4">
                    He has complete knowledge of international academic systems, student lifestyle, university expectations and student challenges in studying overseas. His journey as an international student gives him the opportunity to offer trustworthy, practical, and valuable advice to students aspiring to study abroad.
                  </p>
                  <p className="text-gray-700 leading-relaxed">
                    Over the years, he has supported more than 3000 students and helped them in planning their higher education and receiving admission in many reputed universities such as the USA, the UK, Canada, Australia, Europe, New Zealand, Switzerland, and more.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">The Awards Won By Our Service</h2>
          </div>
          <div className="max-w-3xl mx-auto">
            <img
              src="https://immitrics.com/wp-content/uploads/2024/06/certified-overseas-consultancy-in-india.jpg"
              alt="Certifications"
              className="w-full rounded-lg shadow-xl"
            />
          </div>
          <div className="grid md:grid-cols-4 gap-6 mt-12">
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">Budget-Friendly</div>
              <p className="text-gray-700">Services</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">100%</div>
              <p className="text-gray-700">Visa Success Rate</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">Within 24</div>
              <p className="text-gray-700">Fast Application Processing</p>
            </div>
            <div className="bg-blue-50 p-6 rounded-lg text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">3000+</div>
              <p className="text-gray-700">Successful Stories</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What We Do</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From our extensive experience and unique global partnership network with top-ranked universities, we provide
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 border-t-4 border-blue-600"
                >
                  <IconComponent className="w-12 h-12 text-blue-600 mb-4" />
                  <h3 className="font-bold text-xl text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Our Belief */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Our Belief</h2>
          <p className="text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
            We believe we can help make the world more accessible for study by supporting students' personal, professional, and cultural growth irrespective of their financial situation.
          </p>
        </div>
      </section>

      {/* Complete Services */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Complete Services</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-lg text-center"
              >
                <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900">{service}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Students Trust Us */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-4xl font-bold text-gray-900 mb-6 text-center">
              Why Students Trust Vidya Overseas
            </h2>
            <p className="text-gray-700 leading-relaxed text-lg">
              We maintain a 100% visa success rate by understanding your profile, preparing flawless documents, shortlisting the right universities, conducting multiple mock interviews, and monitoring each and every application till approval. We celebrate when you succeed. With 10+ years of experience, 500+ university tie-ups worldwide, 1-day fast processing, transparent pricing, multilingual assistance, and round-the-clock support, we offer unmatched reliability. Moreover, we promise honesty, commitment, speedy processing, and cost-effective services, as you are not merely a file number to us but the student we want to see succeed, and your dream is our mission.
            </p>
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-3xl font-bold italic leading-relaxed">
              "You keep your eyes on your dreams. Let Vidya Overseas take care of the rest. It's what we've been doing for years. We know what works and what doesn't. And we are dedicated to your success every step of the way"
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;