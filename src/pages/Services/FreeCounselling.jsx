import { Link } from 'react-router-dom'
import { CalendarCheck2, CircleHelp, Globe2, WalletCards, PhoneCall, Mail } from 'lucide-react'

const FreeCounselling = () => {
  const benefits = [
    { icon: CircleHelp, title: 'One-on-One Guidance', desc: 'Personalized counselling from expert consultants.' },
    { icon: Globe2, title: 'Country & Course Clarity', desc: 'Shortlist destinations and programs that suit your profile.' },
    { icon: WalletCards, title: 'Budget Planning', desc: 'Understand tuition, living cost, and funding options.' },
    { icon: CalendarCheck2, title: 'Roadmap Planning', desc: 'Get a clear timeline for tests, applications, and visas.' }
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#edf4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle_at_16%_15%,rgba(147,197,253,0.45),transparent_30%),radial-gradient(circle_at_85%_20%,rgba(196,181,253,0.35),transparent_30%)]" />
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
            <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
              Free Counselling for Study Abroad
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Get expert guidance on your journey with practical advice and a clear action plan.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {benefits.map((item) => (
                <article key={item.title} className="rounded-2xl border border-white/80 bg-white/70 p-4 shadow-[0_10px_24px_rgba(30,64,175,0.12)] backdrop-blur-md">
                  <item.icon className="h-6 w-6 text-blue-600" />
                  <h3 className="mt-2 text-lg font-semibold text-slate-800">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/80 bg-[linear-gradient(130deg,rgba(255,255,255,0.82),rgba(238,244,255,0.88)),url('/images/home/home4.jpg')] bg-cover bg-center p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
            <h2 className="text-2xl font-bold text-slate-800">How to Book</h2>
            <p className="mt-3 text-slate-600">Choose any channel and our team will schedule your session quickly.</p>
            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3 rounded-xl bg-white/70 p-4">
                <PhoneCall className="mt-0.5 h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Call us</p>
                  <p className="font-semibold text-slate-800">+91 9603183999</p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl bg-white/70 p-4">
                <Mail className="mt-0.5 h-5 w-5 text-blue-600" />
                <div>
                  <p className="text-sm text-slate-500">Email us</p>
                  <p className="font-semibold text-slate-800">info@vidyaoverseas.com</p>
                </div>
              </div>
            </div>
            <Link
              to="/contact"
              className="mt-6 inline-block rounded-full bg-gradient-to-r from-blue-700 to-violet-600 px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5"
            >
              Go to Contact Page
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default FreeCounselling
