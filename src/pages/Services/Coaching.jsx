import { BookOpenCheck, Brain, Clock3, FileBadge2 } from 'lucide-react'

const Coaching = () => {
  const tests = ['IELTS', 'PTE', 'TOEFL', 'GRE', 'GMAT', 'SAT']
  const approach = [
    'Expert instructors with years of experience',
    'Personalized study plans',
    'Regular mock tests and practice sessions',
    'Tips and strategies for better scores',
    'Flexible schedules',
    'Comprehensive study materials'
  ]

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
            <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
              Coaching Services
            </h1>
            <p className="mt-3 text-lg text-slate-600">
              Test-focused preparation with smart strategies and measurable score improvement.
            </p>
            <h3 className="mt-8 text-xl font-semibold text-slate-800">Tests We Coach For</h3>
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
              {tests.map((test) => (
                <div key={test} className="rounded-xl bg-white/75 p-3 text-center font-semibold text-slate-800 shadow-[0_8px_18px_rgba(30,64,175,0.12)]">
                  {test}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/80 bg-[linear-gradient(140deg,rgba(255,255,255,0.82),rgba(238,244,255,0.88))] p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
            <h2 className="text-2xl font-bold text-slate-800">Our Coaching Approach</h2>
            <div className="mt-5 space-y-3">
              {approach.map((item, idx) => {
                const icons = [BookOpenCheck, Brain, Clock3, FileBadge2]
                const Icon = icons[idx % icons.length]
                return (
                  <div key={item} className="flex items-start gap-3 rounded-xl bg-white/70 p-3">
                    <Icon className="mt-0.5 h-5 w-5 text-blue-600" />
                    <p className="text-sm text-slate-700">{item}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Coaching
