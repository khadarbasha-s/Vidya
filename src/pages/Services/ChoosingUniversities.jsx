import {
  GraduationCap,
  Wallet,
  Target,
  Globe2,
  Trophy,
  BookOpen,
  Search,
  ClipboardList,
  BarChart3,
  FilePenLine,
  Plane
} from 'lucide-react'

const ChoosingUniversities = () => {
  const factors = [
    {
      icon: GraduationCap,
      title: 'Academic Profile',
      text: 'Your grades, test scores, and academic background'
    },
    {
      icon: Wallet,
      title: 'Budget',
      text: 'Tuition fees, living costs, and available scholarships'
    },
    {
      icon: Target,
      title: 'Career Goals',
      text: 'Your future aspirations and job market opportunities'
    },
    {
      icon: Globe2,
      title: 'Location Preferences',
      text: 'City, climate, and lifestyle preferences'
    },
    {
      icon: Trophy,
      title: 'University Rankings',
      text: 'Academic reputation and program quality'
    },
    {
      icon: BookOpen,
      title: 'Course Content',
      text: 'Curriculum, specializations, and research opportunities'
    }
  ]

  const processSteps = [
    {
      title: 'Profile Analysis',
      text: 'Initial assessment of your profile and preferences',
      icon: Search
    },
    {
      title: 'University Shortlisting',
      text: 'Research and shortlisting of suitable universities',
      icon: ClipboardList
    },
    {
      title: 'Compare Programs',
      text: 'Detailed comparison of programs and costs',
      icon: BarChart3
    },
    {
      title: 'Application Guidance',
      text: 'Guidance on applications, requirements, and deadlines',
      icon: FilePenLine
    }
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] pb-20">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_12%_18%,rgba(147,197,253,0.45),transparent_32%),radial-gradient(circle_at_85%_24%,rgba(196,181,253,0.35),transparent_30%),radial-gradient(circle_at_68%_78%,rgba(191,219,254,0.35),transparent_34%)]" />

      <section className="relative mb-14 w-full overflow-hidden">
        <div className="h-[460px] w-full bg-[linear-gradient(90deg,rgba(0,0,0,0.48),rgba(18,33,84,0.18)),url('/images/service1.png')] bg-cover bg-[center_15%] bg-no-repeat" />
        <div className="absolute left-1/2 top-0 h-full w-full max-w-6xl -translate-x-1/2 px-4">
          <div className="flex h-full flex-col items-center justify-center text-center">
            <h1 className="max-w-5xl text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-6xl bg-gradient-to-r from-blue-300 via-blue-400 to-purple-400 bg-clip-text">
              Choosing Universities and Courses to Study Abroad
            </h1>
            <p className="mt-4 max-w-3xl text-base text-blue-100 sm:text-lg">
              Expert support to choose the right university, course, and location based on your profile and goals.
            </p>
            <Plane className="mt-4 h-5 w-5 animate-bounce text-blue-200/80" />
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Factors We Consider</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {factors.map((factor, idx) => (
            <article
              key={factor.title}
              className="group rounded-2xl border border-white/80 bg-white/70 p-5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(76,29,149,0.18)]"
              style={{ animation: `fadeInUp 0.45s ease ${idx * 70}ms both` }}
            >
              <div className="flex items-start gap-4">
                <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 transition-transform duration-300 group-hover:scale-105">
                  <factor.icon size={22} />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-800">{factor.title}</h3>
                  <p className="mt-1 text-slate-600">{factor.text}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto mt-14 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Our Selection Process</h2>
          <p className="mt-2 text-slate-600">Our streamlined process makes university selection simple and effective.</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {processSteps.map((step, idx) => (
              <article
                key={step.title}
                className="group rounded-2xl border border-white/80 bg-white/70 p-5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(76,29,149,0.18)]"
                style={{ animation: `fadeInUp 0.45s ease ${idx * 80}ms both` }}
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 transition-transform duration-300 group-hover:scale-105">
                    <step.icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">{step.title}</h3>
                    <p className="mt-1 text-slate-600">{step.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ol className="relative space-y-4 pl-2" aria-label="Selection process timeline">
            <div className="pointer-events-none absolute left-6 top-3 bottom-3 w-0.5 bg-gradient-to-b from-blue-300 via-indigo-300 to-purple-300" />
            {processSteps.map((step, idx) => (
              <li
                key={`timeline-${step.title}`}
                className="relative grid grid-cols-[3.25rem_1fr] items-start gap-3"
                style={{ animation: `fadeInUp 0.45s ease ${idx * 100}ms both` }}
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-blue-200 bg-white/90 text-blue-600 shadow-sm">
                  <step.icon size={20} />
                </span>
                <div className="rounded-2xl border border-white/80 bg-white/70 p-4 backdrop-blur-md shadow-[0_10px_22px_rgba(30,64,175,0.1)]">
                  <div>
                    <h3 className="text-base font-semibold text-slate-800">{step.title}</h3>
                    <p className="mt-1 text-sm text-slate-600">{step.text}</p>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  )
}

export default ChoosingUniversities
