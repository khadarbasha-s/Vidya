import { BadgeCheck, FileSearch, Users, PlaneTakeoff } from 'lucide-react'

const Visa = () => {
  const studentVisa = [
    'Visa application guidance',
    'Document preparation and verification',
    'Financial documentation assistance',
    'Interview preparation and mock sessions',
    'Application submission support',
    'Follow-up and status tracking'
  ]

  const touristVisa = [
    'Visit/Tourist visa applications',
    'Documentation assistance',
    'Appointment booking',
    'Application submission',
    'Family and group visa applications'
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
            Visa Services
          </h1>
          <p className="mt-3 text-lg text-slate-600">Complete support for student and tourist visas with accurate documentation and strong interview prep.</p>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <BadgeCheck className="h-6 w-6 text-blue-600" />
              <h2 className="mt-2 text-2xl font-bold text-slate-800">Student Visa Services</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {studentVisa.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <Users className="h-6 w-6 text-blue-600" />
              <h2 className="mt-2 text-2xl font-bold text-slate-800">Tourist Visa Services</h2>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {touristVisa.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3 rounded-xl bg-white/70 p-4">
              <FileSearch className="mt-0.5 h-5 w-5 text-blue-600" />
              <p className="text-sm text-slate-700">Countries: USA, UK, Canada, Australia, New Zealand, Ireland, Singapore, Dubai, and more.</p>
            </div>
            <div className="flex items-start gap-3 rounded-xl bg-white/70 p-4">
              <PlaneTakeoff className="mt-0.5 h-5 w-5 text-blue-600" />
              <p className="text-sm text-slate-700">End-to-end support from profile check to final visa stamping.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Visa
