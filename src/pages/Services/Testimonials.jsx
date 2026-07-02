import { Star } from 'lucide-react'
import { testimonials } from '../../mockData'

const Testimonials = () => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle_at_16%_20%,rgba(147,197,253,0.45),transparent_30%),radial-gradient(circle_at_82%_24%,rgba(196,181,253,0.35),transparent_30%)]" />
      <div className="relative container mx-auto px-4">
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">Student Testimonials</h1>
          <p className="mt-4 text-lg text-slate-600">
            Real experiences from students who trusted Vidya for their study abroad journey.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.id}
              className="rounded-2xl border border-white/80 bg-white/72 p-6 shadow-[0_10px_24px_rgba(30,64,175,0.12)] backdrop-blur-md transition hover:-translate-y-1.5 hover:shadow-[0_16px_30px_rgba(76,29,149,0.18)]"
            >
              <div className="mb-4 flex items-center gap-1 text-amber-400">
                {[...Array(testimonial.rating)].map((_, idx) => (
                  <Star key={`${testimonial.id}-${idx}`} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-sm leading-relaxed text-slate-700">"{testimonial.text}"</p>
              <p className="mt-4 text-base font-semibold text-blue-800">{testimonial.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Testimonials
