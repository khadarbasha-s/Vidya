import {
  Search,
  GraduationCap,
  FileText,
  FileEdit,
  PenSquare,
  FileBadge,
  CheckCircle2,
  Rocket
} from 'lucide-react'

const ApplicationProcess = () => {
  const steps = [
    {
      title: 'Profile Assessment',
      description: 'We evaluate your academic background, test scores, and preferences',
      icon: Search
    },
    {
      title: 'University Selection',
      description: 'Shortlist universities that match your profile and goals',
      icon: GraduationCap
    },
    {
      title: 'Document Preparation',
      description: 'Prepare transcripts, certificates, and required documents',
      icon: FileText
    },
    {
      title: 'Application Forms',
      description: 'Assist in filling applications accurately',
      icon: FileEdit
    },
    {
      title: 'SOP & LOR',
      description: 'Craft strong Statements of Purpose and Letters of Recommendation',
      icon: PenSquare
    },
    {
      title: 'Resume Preparation',
      description: 'Create professional resumes tailored for universities',
      icon: FileBadge
    },
    {
      title: 'Application Review',
      description: 'Thorough review before submission',
      icon: CheckCircle2
    },
    {
      title: 'Submission',
      description: 'Submit applications on time',
      icon: Rocket
    }
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#edf4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <div className="pointer-events-none absolute inset-0 opacity-35 [background-image:radial-gradient(circle_at_12%_18%,rgba(147,197,253,0.45),transparent_32%),radial-gradient(circle_at_85%_24%,rgba(196,181,253,0.38),transparent_30%),radial-gradient(circle_at_68%_78%,rgba(191,219,254,0.35),transparent_34%)]" />

      <section className="relative mb-14 w-full overflow-hidden">
        <div className="h-[430px] w-full bg-[linear-gradient(90deg,rgba(0,0,0,0.58),rgba(26,26,46,0.22)),url('/images/service1.png')] bg-cover bg-center" />
        <div className="absolute inset-0 flex items-center justify-center px-4 text-center">
          <div className="mx-auto max-w-5xl">
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-transparent sm:text-5xl lg:text-6xl bg-gradient-to-r from-blue-300 via-blue-400 to-purple-400 bg-clip-text">
              Study Abroad Application Process
            </h1>
            <p className="mt-4 text-base text-blue-100 sm:text-lg">
              We guide you through every step of your journey
            </p>
          </div>
        </div>
      </section>

      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-slate-800">Application Timeline</h2>
          <p className="mt-2 text-slate-600">Structured support from profile review to final submission</p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="space-y-4">
            {steps.map((step, idx) => (
              <article
                key={step.title}
                className="group rounded-2xl border border-white/80 bg-white/70 p-5 shadow-[0_12px_28px_rgba(30,64,175,0.12)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_36px_rgba(76,29,149,0.18)]"
                style={{ animation: `fadeInUp 0.45s ease ${idx * 70}ms both` }}
              >
                <div className="flex items-start gap-4">
                  <span className="mt-0.5 flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-100 to-purple-100 text-blue-600 transition-transform duration-300 group-hover:scale-105">
                    <step.icon size={22} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-slate-800">{step.title}</h3>
                    <p className="mt-1 text-slate-600">{step.description}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <ol className="relative space-y-4 pl-2">
            <div className="pointer-events-none absolute left-6 top-3 bottom-3 w-0.5 bg-gradient-to-b from-blue-300 via-indigo-300 to-purple-300" />
            {steps.map((step, idx) => (
              <li
                key={`timeline-${step.title}`}
                className="relative grid grid-cols-[3.25rem_1fr] items-start gap-3"
                style={{ animation: `fadeInUp 0.45s ease ${idx * 90}ms both` }}
              >
                <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 border-blue-200 bg-white/90 text-blue-600 shadow-sm">
                  <step.icon size={20} />
                </span>
                <div className="rounded-2xl border border-white/80 bg-white/70 p-4 backdrop-blur-md shadow-[0_10px_22px_rgba(30,64,175,0.1)]">
                  <h3 className="text-base font-semibold text-slate-800">{step.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{step.description}</p>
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

export default ApplicationProcess
