import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About Section */}
          <div>
            <h3 className="text-[#0A3A5E] text-xl font-bold mb-4">Vidya Overseas</h3>
            <p className="text-sm mb-4">
              Your trusted partner in global education. We guide hundreds of students every year to fulfill their dreams of studying abroad.
            </p>
            <div className="flex space-x-3">
              <a href="https://www.instagram.com/vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-pink-500 hover:border-pink-200 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="https://www.youtube.com/@vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-red-500 hover:border-red-200 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </a>
              <a href="https://www.facebook.com/vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-blue-500 hover:border-blue-200 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="https://www.pinterest.com/vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-red-500 hover:border-red-200 transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 19c-.721 0-1.418-.109-2.08-.312.286-.465.713-1.227.956-1.878.088-.299.575-1.973.575-1.973s.146.293.458.439c.434.197 1.091.329 1.78.329 2.343 0 3.931-1.624 3.931-3.8 0-1.649-1.42-2.848-3.432-2.848-2.343 0-3.611 1.496-3.611 3.049 0 1.199.456 2.262 1.437 2.662.161.066.184.092.125.336-.043.165-.14.585-.182.752-.056.227-.227.276-.525.166-1.478-.54-2.399-2.237-2.399-4.025 0-2.937 2.141-5.633 6.191-5.633 3.251 0 5.777 2.316 5.777 5.404 0 3.23-2.033 5.828-4.855 5.828-1.011 0-1.965-.527-2.291-1.155l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.94.29 1.93.448 2.96.448 6.627 0 12-5.373 12-12S18.627 0 12 0z"/>
                </svg>
              </a>
              <a href="https://www.linkedin.com/company/vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-blue-500 hover:border-blue-200 transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com/vidyaoverseas" target="_blank" rel="noopener noreferrer" className="bg-white p-2 rounded border border-slate-200 hover:text-blue-500 hover:border-blue-200 transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-[#0A3A5E] text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-[#0A3A5E] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#0A3A5E] transition-colors">About</Link></li>
              <li><Link to="/services" className="hover:text-[#0A3A5E] transition-colors">Services</Link></li>
              <li><Link to="/study-destination" className="hover:text-[#0A3A5E] transition-colors">Destinations</Link></li>
              <li><Link to="/faq" className="hover:text-[#0A3A5E] transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-[#0A3A5E] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Branches */}
          <div>
            
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h3 className="text-[#0A3A5E] text-lg font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <span className="text-sm">Dilsukhnagar, Hyderabad, Telangana</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone size={20} className="flex-shrink-0" />
                <span className="text-sm">+91 9603183999</span>
              </li>
              <li className="flex items-center space-x-2">
                <Mail size={20} className="flex-shrink-0" />
                <span className="text-sm">info@vidyaoverseas.com</span>
              </li>
            </ul>
            <div className="mt-5">
              <h4 className="font-semibold text-[#0A3A5E] mb-2">Newsletter</h4>
              <p className="text-xs mb-2">Placeholder: Subscribe form will be connected later.</p>
              <div className="rounded-md border border-slate-200 bg-white px-3 py-2 text-xs text-slate-400">
                Enter email... (placeholder)
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 mt-8 pt-6 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Vidya Overseas Consultancy. All rights reserved.</p>
          <p className="mt-2">
            <span className="mx-2">Privacy Policy</span>|
            <span className="mx-2">Terms of Service</span>|
            <span className="mx-2">Sitemap</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
