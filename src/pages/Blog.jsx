import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Clock, ArrowRight, Tag } from 'lucide-react';
import { blogPosts } from '../mockData';
import LeadForm from '../components/LeadForm';
import Seo from '../components/Seo';

const Blog = () => {
  const [cat, setCat] = useState('All');
  const cats = useMemo(() => ['All', ...new Set(blogPosts.map((p) => p.category))], []);
  const posts = cat === 'All' ? blogPosts : blogPosts.filter((p) => p.category === cat);

  return (
    <div className="min-h-screen bg-slate-50">
      <Seo description="Study-abroad guides, test-prep tips, finance advice and visa help from Vidya Overseas. Free resources to plan your journey." />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#0A3A5E] via-[#0d4b78] to-[#0A3A5E] py-16">
        <div className="pointer-events-none absolute -right-10 -top-10 h-72 w-72 rounded-full bg-blue-400/15 blur-3xl" />
        <div className="container relative mx-auto px-4 text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-blue-100 ring-1 ring-white/15">
            <BookOpen size={15} /> Resources
          </span>
          <h1 className="mt-5 text-4xl font-extrabold text-white sm:text-5xl">Guides &amp; Resources</h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/90">
            Practical advice on tests, applications, finances and visas — written by our counsellors.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Category filter */}
        <div className="mb-8 flex flex-wrap gap-2">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                cat === c ? 'bg-[#0A3A5E] text-white' : 'border border-slate-200 bg-white text-slate-600 hover:border-blue-300'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p) => (
            <article key={p.id} className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md">
              <div className="flex h-36 items-center justify-center bg-gradient-to-br from-blue-50 to-slate-100">
                <BookOpen className="text-blue-300" size={48} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-3 flex items-center gap-3 text-xs text-gray-500">
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 font-semibold text-blue-700"><Tag size={12} /> {p.category}</span>
                  <span className="inline-flex items-center gap-1"><Clock size={12} /> {p.readTime}</span>
                </div>
                <h2 className="text-lg font-bold leading-snug text-gray-900">{p.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{p.excerpt}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-gray-400">{p.date}</span>
                  <Link to="/contact" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-600 hover:gap-2">
                    Read more <ArrowRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-2xl rounded-2xl border border-slate-200 bg-white p-8 shadow-sm">
          <LeadForm title="Have a question we haven't covered?" subtitle="Ask our counsellors directly — it's free." />
        </div>
      </div>
    </div>
  );
};

export default Blog;
