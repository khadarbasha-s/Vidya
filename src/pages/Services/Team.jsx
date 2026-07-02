import { Users, BadgeCheck, Briefcase, GraduationCap, ShieldCheck } from 'lucide-react'

const Team = () => {
  const members = [
    { icon: GraduationCap, title: 'Study Abroad Consultants', desc: 'University selection and admissions strategy experts.' },
    { icon: ShieldCheck, title: 'Visa Specialists', desc: 'Experienced in visa documentation and interview prep.' },
    { icon: Briefcase, title: 'Financial Advisors', desc: 'Support for education loans and financial planning.' },
    { icon: Users, title: 'Post-Arrival Support', desc: 'Guidance even after you reach your destination.' }
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
            Our Team
          </h1>
          <p className="mt-3 text-lg text-slate-600">Experienced professionals dedicated to helping students achieve global education goals.</p>

          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {members.map((member) => (
              <article key={member.title} className="rounded-2xl border border-white/80 bg-white/72 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)] transition hover:-translate-y-1">
                <member.icon className="h-6 w-6 text-blue-600" />
                <h3 className="mt-2 text-xl font-semibold text-slate-800">{member.title}</h3>
                <p className="mt-1 text-sm text-slate-600">{member.desc}</p>
              </article>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gradient-to-r from-blue-700 to-violet-600 p-5 text-white">
            <div className="flex items-center gap-2">
              <BadgeCheck className="h-5 w-5" />
              <h3 className="text-lg font-semibold">Why Our Team Stands Out</h3>
            </div>
            <ul className="mt-3 grid gap-2 text-sm text-blue-100 sm:grid-cols-2">
              <li>• Years of industry experience</li>
              <li>• Personalized one-on-one guidance</li>
              <li>• Country-specific requirement expertise</li>
              <li>• Strong commitment to student outcomes</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Team
