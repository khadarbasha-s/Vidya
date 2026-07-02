import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, GraduationCap, Phone } from 'lucide-react'

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false)
  const [isMobileResourcesOpen, setIsMobileResourcesOpen] = useState(false)
  const location = useLocation()

  const resourceItems = [
    { path: '/finder', label: 'University & Course Finder' },
    { path: '/cost-calculator', label: 'Cost & Loan Calculator' },
    { path: '/scholarships', label: 'Scholarships' },
    { path: '/blog', label: 'Guides & Resources' }
  ]

  const serviceItems = [
    { path: '/services', label: 'All Services' },
    { path: '/services/free-counselling', label: 'Free Counselling' },
    { path: '/services/choosing-universities', label: 'Choosing Universities' },
    { path: '/services/application-process', label: 'Application Process' },
    { path: '/services/education-loan', label: 'Education Loan' },
    { path: '/services/visa-application-assistance', label: 'Visa Application Assistance' },
    { path: '/services/pre-departure-support', label: 'Pre-Departure Support' },
    { path: '/services/coaching', label: 'Coaching' },
    { path: '/services/visa', label: 'Visa' },
    { path: '/services/team', label: 'Team' },
    { path: '/services/testimonial', label: 'Testimonials' }
  ]

  const menuItems = [
    { path: '/', label: 'Home' },
    { path: '/study-destination', label: 'Destinations' },
    { path: '/about', label: 'About' },
    { path: '/faq', label: 'FAQ' },
    { path: '/contact', label: 'Contact' }
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 text-slate-800 shadow-sm backdrop-blur">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between py-4">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="rounded-lg bg-[#0A3A5E] p-2 flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <span className="text-xl font-bold text-[#0A3A5E]">Vidya</span>
              <p className="text-xs text-slate-500">Study Abroad Consultancy</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'bg-slate-100 text-[#0A3A5E]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A3A5E]'
                }`}
              >
                {item.label}
              </Link>
            ))}

            {/* Services Dropdown (after Home) */}
            <div className="relative group">
              <Link
                to="/services"
                className={`inline-flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  location.pathname.startsWith('/services')
                    ? 'bg-slate-100 text-[#0A3A5E]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A3A5E]'
                }`}
              >
                Services
                <ChevronDown className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </Link>

              <div className="invisible absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                {serviceItems.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      location.pathname === service.path
                        ? 'bg-slate-100 text-[#0A3A5E]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
                    }`}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Resources Dropdown */}
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                  ['/finder', '/cost-calculator', '/scholarships', '/blog'].includes(location.pathname)
                    ? 'bg-slate-100 text-[#0A3A5E]'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-[#0A3A5E]'
                }`}
              >
                Resources
                <ChevronDown className="h-4 w-4 opacity-70 group-hover:opacity-100" />
              </button>

              <div className="invisible absolute left-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-lg opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                {resourceItems.map((res) => (
                  <Link
                    key={res.path}
                    to={res.path}
                    className={`block rounded-lg px-3 py-2 text-sm transition-colors ${
                      location.pathname === res.path
                        ? 'bg-slate-100 text-[#0A3A5E]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
                    }`}
                  >
                    {res.label}
                  </Link>
                ))}
              </div>
            </div>
            <a
              href="tel:+919603183999"
              className="ml-2 inline-flex items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-slate-300 hover:text-slate-900"
            >
              <Phone size={16} />
              +91 96031 83999
            </a>
            <Link
              to="/contact"
              className="ml-2 rounded-md bg-[#0A3A5E] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#0d4b78]"
            >
              Apply Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden rounded-md p-2 text-[#0A3A5E] hover:bg-slate-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMobileMenuOpen && (
          <nav className="lg:hidden pb-4">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block rounded-md px-4 py-2 text-sm transition-colors duration-200 ${
                  isActive(item.path)
                    ? 'bg-slate-100 text-[#0A3A5E]'
                    : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
                }`}
                onClick={() => {
                  setIsMobileMenuOpen(false)
                  setIsMobileServicesOpen(false)
                }}
              >
                {item.label}
              </Link>
            ))}

            {/* Services accordion (mobile) - after Home */}
            <button
              type="button"
              className={`flex w-full items-center justify-between rounded-md px-4 py-2 text-left text-sm transition-colors duration-200 ${
                location.pathname.startsWith('/services')
                  ? 'bg-slate-100 text-[#0A3A5E]'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
              }`}
              onClick={() => setIsMobileServicesOpen((v) => !v)}
              aria-expanded={isMobileServicesOpen}
            >
              <span className="font-medium">Services</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isMobileServicesOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileServicesOpen && (
              <div className="mt-1 space-y-1 px-2">
                {serviceItems.map((service) => (
                  <Link
                    key={service.path}
                    to={service.path}
                    className={`block rounded-md px-4 py-2 text-sm transition-colors duration-200 ${
                      location.pathname === service.path
                        ? 'bg-slate-100 text-[#0A3A5E]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
                    }`}
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      setIsMobileServicesOpen(false)
                    }}
                  >
                    {service.label}
                  </Link>
                ))}
              </div>
            )}

            {/* Resources accordion (mobile) */}
            <button
              type="button"
              className={`mt-1 flex w-full items-center justify-between rounded-md px-4 py-2 text-left text-sm transition-colors duration-200 ${
                ['/finder', '/cost-calculator', '/scholarships', '/blog'].includes(location.pathname)
                  ? 'bg-slate-100 text-[#0A3A5E]'
                  : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
              }`}
              onClick={() => setIsMobileResourcesOpen((v) => !v)}
              aria-expanded={isMobileResourcesOpen}
            >
              <span className="font-medium">Resources</span>
              <ChevronDown className={`h-4 w-4 transition-transform ${isMobileResourcesOpen ? 'rotate-180' : ''}`} />
            </button>

            {isMobileResourcesOpen && (
              <div className="mt-1 space-y-1 px-2">
                {resourceItems.map((res) => (
                  <Link
                    key={res.path}
                    to={res.path}
                    className={`block rounded-md px-4 py-2 text-sm transition-colors duration-200 ${
                      location.pathname === res.path
                        ? 'bg-slate-100 text-[#0A3A5E]'
                        : 'text-slate-700 hover:bg-slate-100 hover:text-[#0A3A5E]'
                    }`}
                    onClick={() => {
                      setIsMobileMenuOpen(false)
                      setIsMobileResourcesOpen(false)
                    }}
                  >
                    {res.label}
                  </Link>
                ))}
              </div>
            )}
            <a
              href="tel:+919603183999"
              className="mt-2 block rounded-md border border-slate-200 px-4 py-2 text-sm text-slate-700"
            >
              Call: +91 96031 83999
            </a>
            <Link
              to="/contact"
              className="mt-2 block rounded-md bg-[#0A3A5E] px-4 py-2 text-center text-sm font-semibold text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Apply Now
            </Link>
          </nav>
        )}
      </div>
    </header>
  )
}

export default Header
