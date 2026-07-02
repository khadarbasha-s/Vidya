import { PlaneTakeoff, House, Backpack, ShieldCheck, Globe, ClipboardCheck } from 'lucide-react'

const PreDepartureSupport = () => {
  const checklist = [
    { icon: PlaneTakeoff, title: 'Travel Planning', text: 'Flight booking guidance and travel scheduling.' },
    { icon: House, title: 'Accommodation', text: 'Help with housing options and booking support.' },
    { icon: Backpack, title: 'Packing Guidelines', text: 'Smart checklist on essentials and restrictions.' },
    { icon: ShieldCheck, title: 'Health & Insurance', text: 'Mandatory insurance and medical prep advice.' },
    { icon: Globe, title: 'Cultural Orientation', text: 'Local lifestyle, rules, and student tips before arrival.' },
    { icon: ClipboardCheck, title: 'Documents & Contacts', text: 'Critical paperwork and emergency contact readiness.' }
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
            Get Pre-Departure Support
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Prepare for your move abroad with a structured checklist and practical support from our team.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {checklist.map((item) => (
              <article key={item.title} className="rounded-2xl border border-white/80 bg-white/72 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)] transition hover:-translate-y-1">
                <item.icon className="h-6 w-6 text-blue-600" />
                <h3 className="mt-2 text-lg font-semibold text-slate-800">{item.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-8 rounded-2xl bg-gradient-to-r from-blue-700 to-violet-600 p-5 text-white">
            <h3 className="text-xl font-semibold">What to Expect</h3>
            <p className="mt-2 text-sm sm:text-base text-blue-100">
              We help you transition smoothly with orientation, actionable guidance, and complete readiness before departure.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default PreDepartureSupport
