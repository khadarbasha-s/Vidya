import { ListChecks, Wallet, FileStack, Shield } from 'lucide-react'

const VisaApplicationAssistance = () => {
  const support = [
    'Eligibility assessment',
    'Document checklist preparation',
    'Financial documentation guidance',
    'Application form filling assistance',
    'Mock interview sessions',
    'Interview preparation and tips',
    'Application submission support',
    'Status tracking and follow-up'
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
            Student Visa Application Assistance
          </h1>
          <p className="mt-3 text-lg text-slate-600">
            Complete visa application support to maximize approval chances.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <div className="flex items-center gap-2">
                <ListChecks className="h-6 w-6 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-800">What We Handle</h2>
              </div>
              <div className="mt-4 grid gap-2 sm:grid-cols-2">
                {support.map((item) => (
                  <div key={item} className="rounded-xl bg-white/70 px-3 py-2 text-sm text-slate-700">{item}</div>
                ))}
              </div>
            </article>
            <article className="space-y-4">
              <div className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
                <FileStack className="h-6 w-6 text-blue-600" />
                <h3 className="mt-2 text-xl font-semibold text-slate-800">Countries We Assist</h3>
                <p className="mt-2 text-sm text-slate-600">USA, UK, Canada, Australia, New Zealand, Ireland, Singapore, Dubai, and many more.</p>
              </div>
              <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-violet-600 p-5 text-white shadow-[0_10px_24px_rgba(30,64,175,0.22)]">
                <div className="flex items-center gap-2">
                  <Shield className="h-5 w-5" />
                  <h3 className="text-xl font-semibold">Our Success Rate</h3>
                </div>
                <p className="mt-2 text-sm text-blue-100">100% visa success through careful preparation, complete documentation, and expert interview support.</p>
                <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs"><Wallet className="h-3.5 w-3.5" /> Trusted process</div>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  )
}

export default VisaApplicationAssistance
