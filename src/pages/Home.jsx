import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Globe, Award, Users, Clock, GraduationCap, Plane } from 'lucide-react';
import { countries, features, processSteps, stats } from '../mockData';
import TestimonialCarousel from '../components/TestimonialCarousel';
import TrustBadges from '../components/TrustBadges';
import PartnerUniversities from '../components/PartnerUniversities';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../components/ui/accordion';
import { faqs } from '../mockData';
import { useToast } from '../hooks/use-toast';
import Seo from '../components/Seo';

// Famous universities shown on the back of each country flip card
const famousColleges = {
  usa: ['MIT', 'Stanford University', 'Harvard University', 'Caltech', 'UC Berkeley', 'Princeton University'],
  uk: ['University of Oxford', 'University of Cambridge', 'Imperial College London', 'UCL', 'University of Edinburgh', "King's College London"],
  canada: ['University of Toronto', 'McGill University', 'UBC', 'University of Waterloo', 'University of Alberta', 'McMaster University'],
  australia: ['University of Melbourne', 'ANU', 'University of Sydney', 'UNSW Sydney', 'University of Queensland', 'Monash University'],
  'new-zealand': ['University of Auckland', 'University of Otago', 'Victoria Univ. Wellington', 'University of Canterbury', 'Massey University', 'University of Waikato'],
  ireland: ['Trinity College Dublin', 'University College Dublin', 'University of Galway', 'University College Cork', 'Dublin City University', 'University of Limerick'],
  dubai: ['Heriot-Watt Dubai', 'Univ. of Wollongong Dubai', 'BITS Pilani Dubai', 'Middlesex Univ. Dubai', 'Amity University Dubai', 'Canadian University Dubai'],
  singapore: ['National Univ. of Singapore', 'Nanyang Tech. (NTU)', 'SMU', 'SUTD', 'SIT', 'SUSS'],
  italy: ['Politecnico di Milano', 'University of Bologna', 'Sapienza Univ. of Rome', 'Politecnico di Torino', 'University of Padua', 'University of Milan'],
  netherlands: ['TU Delft', 'University of Amsterdam', 'TU Eindhoven', 'Leiden University', 'Utrecht University', 'Erasmus Univ. Rotterdam'],
  germany: ['TU Munich', 'LMU Munich', 'Heidelberg University', 'RWTH Aachen', 'Humboldt Univ. Berlin', 'KIT Karlsruhe'],
};

const Home = () => {
  const [hoveredButton, setHoveredButton] = useState('consultation'); // Default: 'consultation' is blue
  const { toast } = useToast();
  const [heroForm, setHeroForm] = useState({ name: '', email: '', phone: '', country: '' });
  const handleHeroChange = (e) => setHeroForm({ ...heroForm, [e.target.name]: e.target.value });
  const handleHeroSubmit = (e) => {
    e.preventDefault();
    toast({ title: 'Request received!', description: 'Thanks! Our counsellors will contact you within 24 hours.' });
    setHeroForm({ name: '', email: '', phone: '', country: '' });
  };

  // Reveal elements with the `reveal` class as they scroll into view
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('reveal-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="min-h-screen">
      <Seo description="Vidya Overseas helps students study abroad — free counselling, university selection, applications, education loans, and visa assistance for USA, UK, Canada, Australia, and more." />
      {/* Hero Section */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: 'calc(100vh - 77px)' }}
      >
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url('/images/home/home.png')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            backgroundColor: '#1a1a1a' // Fallback dark color
          }}
        >
          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/40"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
              Your Journey to{' '}
              <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent">
                Study Abroad
              </span>{' '}
              Starts Here
            </h1>

            {/* Subheading */}
            <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl leading-relaxed">
              From country selection to post-arrival settlement — Vidya guides you every step of the way to your dream university.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-16">
              <Link
                to="/contact"
                onMouseEnter={() => setHoveredButton('consultation')}
                onMouseLeave={() => setHoveredButton('consultation')}
                className={`inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-2xl group ${
                  hoveredButton === 'consultation'
                    ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/30 hover:border-white/40 active:bg-white/40'
                }`}
              >
                Book Free Consultation
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/services"
                onMouseEnter={() => setHoveredButton('services')}
                onMouseLeave={() => setHoveredButton('consultation')}
                className={`inline-flex items-center justify-center px-8 py-4 rounded-lg font-semibold text-white transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-xl ${
                  hoveredButton === 'services'
                    ? 'bg-blue-600 hover:bg-blue-700 active:bg-blue-800'
                    : 'bg-white/10 backdrop-blur-sm border border-white/20 hover:bg-white/30 hover:border-white/40 active:bg-white/40'
                }`}
              >
                Explore Services
              </Link>
            </div>

            {/* Statistics Bar */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Students Placed */}
              <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-lg">
                    <GraduationCap className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">3000+</div>
                    <div className="text-sm text-white/70">Students Placed</div>
                  </div>
                </div>
              </div>

              {/* Countries */}
              <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-lg">
                    <Globe className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">11+</div>
                    <div className="text-sm text-white/70">Countries</div>
                  </div>
                </div>
              </div>

              {/* Visa Success Rate */}
              <div className="bg-gray-900/70 backdrop-blur-md rounded-xl p-5 border border-white/20 shadow-lg">
                <div className="flex items-start gap-4">
                  <div className="bg-green-500/20 p-3 rounded-lg">
                    <Users className="w-6 h-6 text-green-400" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-white mb-1">100%</div>
                    <div className="text-sm text-white/70">Visa Success Rate</div>
                  </div>
                </div>
              </div>
            </div>
            </div>

            {/* Contact form card */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-white/20 bg-white/95 p-6 shadow-2xl backdrop-blur-md sm:p-7">
                <h3 className="text-2xl font-bold text-gray-900">Book Free Consultation</h3>
                <p className="mt-1 text-sm text-gray-500">Fill in your details and our counsellors will call you back within 24 hours.</p>
                <form onSubmit={handleHeroSubmit} className="mt-5 space-y-4">
                  <input
                    type="text" name="name" required value={heroForm.name} onChange={handleHeroChange}
                    placeholder="Full Name"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15"
                  />
                  <input
                    type="email" name="email" required value={heroForm.email} onChange={handleHeroChange}
                    placeholder="Email Address"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15"
                  />
                  <input
                    type="tel" name="phone" required value={heroForm.phone} onChange={handleHeroChange}
                    placeholder="Mobile Number"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15"
                  />
                  <input
                    type="text" name="country" value={heroForm.country} onChange={handleHeroChange}
                    placeholder="Preferred Country (e.g., USA, UK, Canada)"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition focus:border-blue-600 focus:bg-white focus:ring-2 focus:ring-blue-600/15"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 hover:shadow-lg"
                  >
                    Book Free Consultation
                    <ArrowRight className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Country marquee — fills the bottom of the hero */}
        <div className="absolute inset-x-0 bottom-0 z-10 pb-6">
          <p className="container mx-auto mb-3 px-4 text-xs font-semibold uppercase tracking-widest text-white/70">
            Popular Study Destinations
          </p>
          <div className="overflow-hidden">
            <div className="flex w-max animate-marquee items-center py-1">
              {[...countries, ...countries].map((country, i) => (
                <div
                  key={`${country.id}-${i}`}
                  className="mr-5 flex flex-shrink-0 items-center gap-3 rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-md"
                >
                  <img
                    src={country.image}
                    alt={country.name}
                    loading="lazy"
                    className="h-12 w-16 flex-shrink-0 rounded-md object-cover"
                  />
                  <span className="whitespace-nowrap text-base font-semibold text-white">
                    {country.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-lg border-2 border-blue-100 hover:border-blue-300 transition-all duration-300 hover:shadow-lg"
              >
                <CheckCircle className="w-12 h-12 text-blue-600 mb-3" />
                <h3 className="font-bold text-lg text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-8 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-4 items-center max-w-5xl mx-auto">
            <div className="flex items-center justify-center">
              <img
                src="/images/home/home2.jpg"
                alt="Consultation"
                className="rounded-lg shadow-xl w-full max-w-md h-auto object-contain"
              />
            </div>
            <div>
              <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-3">
                Best Study Abroad Consultants in Hyderabad
              </h2>
              <p className="text-gray-700 mb-2 leading-relaxed text-sm">
                <strong>Planning to study abroad?</strong> You have come to the right place! <strong>Vidya Overseas Consultancy</strong> is one of the best Study Abroad Consultants in Hyderabad. We guide hundreds of students every year to fulfil their dreams.
              </p>
              <p className="text-gray-700 mb-3 leading-relaxed text-sm">
                We understand that studying abroad can be overwhelming. That's why we're here, to make everything simple, clear, and stress-free for you.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-sm transition-all duration-300 hover:gap-3 group"
              >
                Learn More About Us <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Accreditation Section */}
      <TrustBadges />

      {/* Partner Universities */}
      <PartnerUniversities />

      {/* Countries Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Make Your Choice for the Preferred Nation
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Selecting the best country to study abroad is a very important decision. Our professional counsellors will help you choose based on your academic goals, budget, and future plans.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {countries.map((country) => (
              <Link
                key={country.id}
                to={`/country/${country.id}`}
                className="group block aspect-[4/5] [perspective:1200px]"
              >
                <div className="relative h-full w-full rounded-lg shadow-md transition-transform duration-700 [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)]">
                  {/* Front */}
                  <div className="absolute inset-0 flex flex-col overflow-hidden rounded-lg border-2 border-gray-200 bg-white [backface-visibility:hidden]">
                    <div className="flex-1 overflow-hidden">
                      <img
                        src={country.image}
                        alt={country.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-white p-3">
                      <h3 className="text-center text-sm font-bold text-gray-900">
                        Study in {country.name}
                      </h3>
                    </div>
                  </div>
                  {/* Back */}
                  <div className="absolute inset-0 flex flex-col rounded-lg border-2 border-[#0A3A5E] bg-gradient-to-br from-[#0A3A5E] to-[#0d4b78] p-3 text-white [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <h3 className="mb-2 border-b border-white/15 pb-2 text-center text-xs font-bold uppercase tracking-wide text-blue-100">
                      Top Universities in {country.name}
                    </h3>
                    <ul className="flex flex-1 flex-col justify-between py-1">
                      {(famousColleges[country.id] || []).map((college) => (
                        <li key={college} className="flex items-start gap-1.5 text-xs leading-tight">
                          <GraduationCap className="mt-0.5 h-3.5 w-3.5 flex-shrink-0 text-blue-300" />
                          <span>{college}</span>
                        </li>
                      ))}
                    </ul>
                    <span className="mt-2 flex items-center justify-center gap-1 border-t border-white/15 pt-2 text-xs font-semibold text-blue-100">
                      Explore <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
            {/* Many More Card */}
            <Link
              to="/study-destination"
              className="group flex aspect-[4/5] flex-col overflow-hidden rounded-lg border-2 border-gray-200 bg-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:border-blue-500 hover:shadow-xl"
            >
              <div className="flex-1 overflow-hidden">
                <img
                  src="/images/home/home17.png"
                  alt="Many More Countries"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                />
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-white p-3">
                <h3 className="text-center text-sm font-bold text-gray-900 transition-colors group-hover:text-blue-600">
                  Many More
                </h3>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-gradient-to-br from-blue-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How We Support Your Study Abroad Dream?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              At Vidya, we understand that studying abroad is not just about gaining an education; it's about embarking on a life-changing journey that shapes your future.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {processSteps.map((step, index) => (
              <div
                key={step.step}
                className="reveal"
                style={{ animationDelay: `${index * 90}ms` }}
              >
                <div className="group h-full rounded-lg border-t-4 border-blue-600 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-[#0A3A5E] hover:shadow-2xl">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-blue-600 text-xl font-bold text-white transition-all duration-300 group-hover:scale-110 group-hover:bg-[#0A3A5E]">
                    {step.step}
                  </div>
                  <h3 className="mb-3 text-lg font-bold text-gray-900 transition-colors group-hover:text-blue-600">{step.title}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">
              Discovering Our Biggest Successes
            </h2>
            <p className="text-xl text-blue-100">The Stories Behind Our Great Achievements</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-xl text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gradient-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Happy Students Reflect on Their Journey with us
            </h2>
            <p className="text-xl text-gray-600">
              Experience Joy in 190+ Countries and Across the World
            </p>
          </div>
          <TestimonialCarousel />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-900 mb-4">Common Questions Answered</h2>
              <p className="text-xl text-gray-600">
                At the heart of our commitment to providing exceptional immigration solutions
              </p>
            </div>
            <Accordion type="single" collapsible className="space-y-4">
              {faqs.slice(0, 5).map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="bg-gray-50 px-6 rounded-lg border border-gray-200">
                  <AccordionTrigger className="text-left font-semibold text-gray-900 hover:text-blue-600">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
            <div className="text-center mt-8">
              <Link
                to="/faq"
                className="inline-flex items-center text-blue-600 hover:text-blue-700 font-semibold text-lg transition-all duration-300 hover:gap-3 group"
              >
                View All FAQs <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Book a free counselling session with our expert advisors today!
          </p>
          <Link
            to="/contact"
            className="inline-block px-12 py-4 rounded-full font-semibold text-lg text-white transition-all duration-300 ease-in-out bg-blue-600 hover:bg-blue-700 active:bg-blue-800 hover:scale-105 hover:shadow-2xl"
          >
            BOOK FREE COUNSELLING
          </Link>
        </div>
      </section>

    </div>
  );
};

export default Home;