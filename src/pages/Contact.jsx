import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageSquare, CalendarCheck, ShieldCheck } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { useToast } from '../hooks/use-toast';
import Seo from '../components/Seo';

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    country: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Mock form submission
    toast({
      title: "Success!",
      description: "Thank you for contacting us. We'll get back to you within 24 hours.",
    });
    setFormData({
      name: '',
      email: '',
      phone: '',
      country: '',
      message: ''
    });
  };

  const contactInfo = [
    {
      icon: MapPin,
      title: 'Our Locations',
      lines: ['6 branches across Telangana & Andhra Pradesh'],
    },
    {
      icon: Phone,
      title: 'Phone',
      lines: ['+91 96031 83999'],
    },
    {
      icon: Mail,
      title: 'Email',
      lines: ['info@vidyaoverseas.com'],
    },
    {
      icon: Clock,
      title: 'Working Hours',
      lines: ['Mon – Sat: 9:00 AM – 7:00 PM', 'Sunday: Closed'],
    },
  ];

  const branches = [
    {
      name: 'Dilsukhnagar Branch',
      address: 'Dilsukhnagar, Hyderabad, Telangana 500036',
      phone: '+91 9876543210',
      email: 'dilsukhnagar@vidyaoverseas.com'
    },
    {
      name: 'Secunderabad Branch',
      address: 'Secunderabad, Hyderabad, Telangana 500003',
      phone: '+91 9876543211',
      email: 'secunderabad@vidyaoverseas.com'
    },
    {
      name: 'Vanasthalipuram Branch',
      address: 'Vanasthalipuram, Hyderabad, Telangana 500070',
      phone: '+91 9876543212',
      email: 'vanasthalipuram@vidyaoverseas.com'
    },
    {
      name: 'Vijayawada Branch',
      address: 'Vijayawada, Andhra Pradesh 520010',
      phone: '+91 9876543213',
      email: 'vijayawada@vidyaoverseas.com'
    },
    {
      name: 'Warangal Branch',
      address: 'Warangal, Telangana 506002',
      phone: '+91 9876543214',
      email: 'warangal@vidyaoverseas.com'
    },
    {
      name: 'Kodad Branch',
      address: 'Kodad, Telangana 508206',
      phone: '+91 9876543215',
      email: 'kodad@vidyaoverseas.com'
    }
  ];

  const fieldClass =
    'w-full rounded-xl border-slate-200 bg-slate-50/60 focus:bg-white focus:border-[#0A3A5E] focus:ring-2 focus:ring-[#0A3A5E]/15';

  return (
    <div className="min-h-screen bg-slate-50/40">
      <Seo title="Contact Us" description="Get in touch with Vidya Overseas. Book free counselling, find our branch locations across Telangana & Andhra Pradesh, or send us a message." />
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#eef4ff] via-[#f3f7ff] to-slate-50/40">
        <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-[#0A3A5E]/5 blur-2xl" />
        <div className="pointer-events-none absolute -left-10 top-24 h-56 w-56 rounded-full bg-pink-400/10 blur-2xl" />
        <div className="container relative mx-auto px-4 py-16 sm:py-20">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-medium text-[#0A3A5E] shadow-sm ring-1 ring-slate-200">
            <MessageSquare size={15} /> Contact Us
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
            We&apos;d Love to Hear <span className="text-[#0A3A5E]">From You</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Fill out the form below and our team of expert counsellors will get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="relative -mt-6 pb-20">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 lg:grid-cols-5">
            {/* Form Card */}
            <div className="lg:col-span-3">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-9">
                <div className="mb-7 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-pink-600/10 text-pink-600">
                    <Send size={20} />
                  </span>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">Send Us a Message</h2>
                    <p className="text-sm text-slate-500">We typically reply within one business day.</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                      Full Name <span className="text-pink-600">*</span>
                    </label>
                    <Input id="name" name="name" type="text" required value={formData.name}
                      onChange={handleChange} placeholder="Enter your full name" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
                      Email Address <span className="text-pink-600">*</span>
                    </label>
                    <Input id="email" name="email" type="email" required value={formData.email}
                      onChange={handleChange} placeholder="you@example.com" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
                      Phone Number <span className="text-pink-600">*</span>
                    </label>
                    <Input id="phone" name="phone" type="tel" required value={formData.phone}
                      onChange={handleChange} placeholder="+91 XXXXX XXXXX" className={fieldClass} />
                  </div>
                  <div>
                    <label htmlFor="country" className="mb-2 block text-sm font-medium text-slate-700">
                      Preferred Country
                    </label>
                    <Input id="country" name="country" type="text" value={formData.country}
                      onChange={handleChange} placeholder="e.g., USA, UK, Canada" className={fieldClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
                      Message <span className="text-pink-600">*</span>
                    </label>
                    <Textarea id="message" name="message" required value={formData.message}
                      onChange={handleChange} placeholder="Tell us about your study abroad plans" rows={5}
                      className={fieldClass} />
                  </div>
                  <div className="sm:col-span-2">
                    <Button type="submit"
                      className="w-full rounded-xl bg-blue-600 py-6 text-base font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700">
                      <Send className="mr-2" size={18} />
                      Send Message
                    </Button>
                  </div>
                  <p className="sm:col-span-2 flex items-center justify-center gap-2 text-xs text-slate-400">
                    <ShieldCheck size={14} /> Your information will stay confidential. We respect your privacy.
                  </p>
                </form>
              </div>
            </div>

            {/* Info column */}
            <div className="space-y-6 lg:col-span-2">
              <div className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                <h2 className="mb-6 text-2xl font-bold text-slate-900">Get In Touch</h2>
                <div className="space-y-5">
                  {contactInfo.map(({ icon: Icon, title, lines }) => (
                    <div key={title} className="flex items-start gap-4">
                      <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-[#0A3A5E]/10 text-[#0A3A5E]">
                        <Icon size={20} />
                      </span>
                      <div>
                        <h3 className="font-semibold text-slate-900">{title}</h3>
                        {lines.map((line) => (
                          <p key={line} className="text-sm text-slate-600">{line}</p>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#0A3A5E] to-[#0d4b78] p-7 text-white shadow-[0_18px_40px_rgba(10,58,94,0.35)]">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                  <CalendarCheck size={20} />
                </span>
                <h3 className="mt-4 text-xl font-bold">Book Free Counselling</h3>
                <p className="mt-2 text-sm text-blue-100/90">
                  Schedule a one-on-one session with our expert counsellors to discuss your study abroad plans.
                </p>
                <Button className="mt-5 w-full rounded-xl bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700">
                  Book Appointment
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Branch Locations */}
      <section className="border-t border-slate-200/70 bg-white py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">Our Branch Locations</h2>
            <p className="mt-3 text-lg text-slate-600">Visit us at any of our convenient locations</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {branches.map((branch) => (
              <div key={branch.name}
                className="group rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0A3A5E]/20 hover:shadow-xl">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0A3A5E]/10 text-[#0A3A5E] transition group-hover:bg-[#0A3A5E] group-hover:text-white">
                    <MapPin size={18} />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">{branch.name}</h3>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-slate-400" />
                    <p className="text-slate-600">{branch.address}</p>
                  </div>
                  <a href={`tel:${branch.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-slate-600 hover:text-[#0A3A5E]">
                    <Phone className="h-4 w-4 flex-shrink-0 text-slate-400" />
                    {branch.phone}
                  </a>
                  <a href={`mailto:${branch.email}`} className="flex items-center gap-3 break-all text-slate-600 hover:text-[#0A3A5E]">
                    <Mail className="h-4 w-4 flex-shrink-0 text-slate-400" />
                    {branch.email}
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
