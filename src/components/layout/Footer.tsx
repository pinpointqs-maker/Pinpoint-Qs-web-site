import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ChevronRight } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <div className="relative flex items-center justify-center text-white">
                <MapPin className="w-8 h-8 text-amber-500" strokeWidth={1.5} />
                <div className="absolute top-[30%] w-3 h-3 border-2 border-amber-500 rounded-full" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white">
                  PINPOINT
                </span>
                <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                  Quantity Surveyors
                </span>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-slate-400">
              Your trusted partner in Quantity Surveying & Project Management. We deliver precision, efficiency, and value engineering for all your construction goals.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Contact Us', path: '/contact' },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group flex items-center text-sm text-slate-400 hover:text-amber-500 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 mr-2 opacity-0 -ml-6 group-hover:opacity-100 group-hover:ml-0 transition-all duration-300 text-amber-500" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-2">
            <h3 className="text-white font-semibold mb-6 uppercase tracking-wider text-sm">Contact Information</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 text-sm text-slate-400">
                <MapPin className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                <span>
                  No. 160, Rajasinghe Mawatha,<br />
                  Kaduwela,<br />
                  Sri Lanka
                </span>
              </li>
              <li className="flex items-center gap-4 text-sm text-slate-400">
                <Phone className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="tel:+94773717682" className="hover:text-amber-500 transition-colors">
                  +94 77 371 7682
                </a>
              </li>
              <li className="flex items-center gap-4 text-sm text-slate-400">
                <Mail className="w-5 h-5 text-amber-500 shrink-0" />
                <a href="mailto:pinpoint.qs@gmail.com" className="hover:text-amber-500 transition-colors">
                  pinpoint.qs@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-slate-500">
            &copy; {currentYear} Pinpoint Quantity Surveyors. All rights reserved.
          </p>
          <div className="text-xs text-slate-500">
            Designed to precise standards.
          </div>
        </div>
      </div>
    </footer>
  );
}
