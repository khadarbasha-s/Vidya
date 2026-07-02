import { Landmark, FileCheck2, BadgeDollarSign, BriefcaseBusiness } from 'lucide-react'

const EducationLoan = () => {
  const services = [
    'Guidance on available loan options',
    'Comparison of different bank offers',
    'Documentation assistance',
    'Application form filling support',
    'Liaison with banks',
    'Follow-up on loan approval'
  ]

  const coverage = ['Tuition fees', 'Living expenses', 'Travel expenses', 'Other study-related costs']

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-[#eef4ff] via-[#eef2ff] to-[#f8f4ff] py-16">
      <section className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/80 bg-white/70 p-8 shadow-[0_18px_38px_rgba(30,64,175,0.14)] backdrop-blur-md">
          <h1 className="text-4xl font-extrabold text-transparent sm:text-5xl bg-gradient-to-r from-blue-700 to-violet-600 bg-clip-text">
            Education Loan for Abroad Studies
          </h1>
          <p className="mt-3 max-w-3xl text-lg text-slate-600">
            Financial assistance with trusted banks so you can focus on admissions, not funding stress.
          </p>

          <div className="mt-8 grid gap-5 lg:grid-cols-3">
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <Landmark className="h-6 w-6 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-slate-800">Loan Assistance Services</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {services.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <BadgeDollarSign className="h-6 w-6 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-slate-800">Loan Coverage</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                {coverage.map((item) => <li key={item}>• {item}</li>)}
              </ul>
            </article>
            <article className="rounded-2xl bg-white/75 p-5 shadow-[0_10px_24px_rgba(30,64,175,0.12)]">
              <FileCheck2 className="h-6 w-6 text-blue-600" />
              <h3 className="mt-2 text-xl font-semibold text-slate-800">Required Documents</h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>• University admission letter</li>
                <li>• Academic documents</li>
                <li>• Financial statements</li>
                <li>• Income proof</li>
                <li>• Collateral (if required)</li>
                <li>• Passport and visa documents</li>
              </ul>
            </article>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-gradient-to-r from-blue-700 to-violet-600 p-5 text-white">
            <BriefcaseBusiness className="h-5 w-5" />
            <p className="text-sm sm:text-base">We coordinate with multiple banks to maximize approval chances and reduce processing delays.</p>
          </div>
        </div>
      </section>
    </div>
  )
}

export default EducationLoan
