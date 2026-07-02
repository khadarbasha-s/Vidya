import React from 'react';
import { GraduationCap, FileText, DollarSign, FileCheck, Shield } from 'lucide-react';
import { services } from '../../mockData';
import { Link } from 'react-router-dom';

const Services = () => {
  const iconMap = {
    'GraduationCap': GraduationCap,
    'FileText': FileText,
    'DollarSign': DollarSign,
    'FileCheck': FileCheck,
    'Shield': Shield
  };

  const visibleServices = services.filter((service) => service.icon !== 'FolderOpen');

  return (
    <div className="min-h-screen overflow-hidden bg-gradient-to-br from-[#edf4ff] via-[#eef2ff] to-[#f7f5ff]">
      <div className="pointer-events-none absolute inset-0 opacity-40 [background-image:radial-gradient(circle_at_12%_16%,rgba(147,197,253,0.5),transparent_30%),radial-gradient(circle_at_83%_22%,rgba(196,181,253,0.4),transparent_32%),radial-gradient(circle_at_66%_80%,rgba(191,219,254,0.42),transparent_34%)]" />

      <section className="relative w-full min-h-[calc(100vh-76px)] pt-4 lg:pt-0">
        <div className="grid min-h-[calc(100vh-76px)] lg:grid-cols-[1fr_1.1fr]">
            <div className="h-full overflow-hidden bg-slate-100/40">
              <img
                src="/images/service1.png"
                alt="Students planning study abroad"
                className="h-full min-h-[300px] w-full object-cover object-center"
              />
            </div>

            <div className="relative overflow-hidden bg-[linear-gradient(120deg,rgba(238,244,255,0.88),rgba(246,240,255,0.92)),url('/images/home/home4.jpg')] bg-cover bg-center p-6 sm:p-8">
              <h1 className="text-4xl font-extrabold leading-tight text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
                Easy Study Abroad
              </h1>
              <p className="mt-3 max-w-2xl text-lg text-slate-700">
                Comprehensive services to make your study abroad journey smooth
              </p>

              <div className="mt-8 grid gap-4 md:grid-cols-2">
                {visibleServices.map((service) => {
                  const IconComponent = iconMap[service.icon];
                  return (
                    <article
                      key={service.id}
                      className="rounded-2xl border border-white/85 bg-white/72 p-4 shadow-[0_10px_22px_rgba(30,64,175,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(76,29,149,0.18)]"
                    >
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-violet-100 text-blue-600">
                          <IconComponent className="h-5 w-5" />
                        </span>
                        <div>
                          <h3 className="text-xl font-bold text-slate-800">{service.title}</h3>
                          <p className="mt-1 text-base leading-relaxed text-slate-600">{service.description}</p>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
              <div className="mt-6 rounded-2xl bg-gradient-to-r from-[#274cbf]/95 to-[#283e97]/90 px-6 py-6 text-center text-white">
            <p className="text-xl font-medium">
              Get expert support to secure admission in top universities worldwide.
            </p>
            <Link
              to="/services/free-counselling"
              className="mt-4 inline-block rounded-full bg-white px-8 py-3 text-base font-semibold text-[#1f3f95] transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Get Free Consultation
            </Link>
          </div>
        </div>
        </div>
      </section>
    </div>
  );
};

export default Services;