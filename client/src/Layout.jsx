import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from './utils';
import { Brain, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion, AnimatePresence } from 'framer-motion';
import logoWoBg from '@/assets/logo_wo_bg.png';
import dfwLogo from '@/assets/logo-D-TjlNlJ.png';

export default function Layout({ children, currentPageName }) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'Home' },
    { name: 'Register', page: 'Register' },
    { name: 'Participants', page: 'Participants' },
    { name: 'Sponsors', page: 'Sponsors' },
    { name: 'Rules & Terms', page: 'Rules' },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <style>{`
        :root {
          --primary: 243 75% 59%;
          --primary-foreground: 0 0% 100%;
        }
      `}</style>
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gradient-to-r from-indigo-950 to-indigo-800 backdrop-blur-xl border-b border-indigo-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Logo Section */}
          <div
            className={`flex items-center justify-start border-b border-indigo-700/30 transition-all duration-300 ${
              isScrolled ? 'h-20 md:h-24' : 'h-32 md:h-40'
            }`}
          >
            <Link to={createPageUrl('Home')} className="flex items-center gap-3">
              <img 
                src={logoWoBg} 
                alt="DFW 2026 AI & Startup Competition" 
                className={`w-auto object-contain transition-all duration-300 ${
                  isScrolled ? 'h-40 md:h-48' : 'h-80 md:h-96'
                }`}
              />
              <div
                className={`w-1 bg-white/30 mx-4 transition-all duration-300 ${
                  isScrolled ? 'h-12 md:h-16' : 'h-24 md:h-32'
                }`}
              ></div>
              <div className="flex items-center gap-4">
                <img 
                  src={dfwLogo} 
                  alt="DFW IT Association" 
                  className={`w-auto transition-all duration-300 ${
                    isScrolled ? 'h-20 md:h-24' : 'h-32 md:h-40'
                  }`}
                />
                <div className="text-white">
                  <div className="text-2xl md:text-3xl font-bold tracking-tight">DFW IT</div>
                  <div className="text-xl md:text-2xl font-light tracking-wide">Association</div>
                </div>
              </div>
            </Link>
          </div>

          {/* Navigation Section */}
          <div className="flex items-center justify-between h-16">
            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1 mx-auto">
              {navLinks.map((link) => (
                <Link
                  key={link.page}
                  to={createPageUrl(link.page)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPageName === link.page
                      ? 'bg-white/20 text-white'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link to={createPageUrl('Register')}>
                <Button className="ml-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 text-white shadow-lg shadow-indigo-500/25">
                  Register Now
                </Button>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-lg hover:bg-white/10 text-white mx-auto"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-gradient-to-r from-indigo-950 to-indigo-800 border-t border-indigo-700/50"
            >
              <div className="px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded-lg text-sm font-medium ${
                      currentPageName === link.page
                        ? 'bg-white/20 text-white'
                        : 'text-white/80'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link to={createPageUrl('Register')} onClick={() => setMobileMenuOpen(false)}>
                  <Button className="w-full mt-4 bg-gradient-to-r from-indigo-600 to-violet-600">
                    Register Now
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="pt-48 md:pt-56">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="mb-4">
                <img 
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69628e0c22535784abf9189a/c5776eea2_logo.png" 
                  alt="DFW 2026 AI & Startup Competition" 
                  className="h-16 w-auto"
                />
              </div>
                <p className="text-slate-400 text-sm max-w-md">
                Hosted by{' '}
                <a 
                  href="https://dfwit.org/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-indigo-400 hover:text-indigo-300 transition-colors underline"
                >
                  DFW IT Association
                </a>
                , bringing together the brightest minds in AI and startups across the Dallas-Fort Worth metroplex.
                </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.page}
                    to={createPageUrl(link.page)}
                    className="block text-slate-400 hover:text-white text-sm transition-colors"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <div className="space-y-2 text-slate-400 text-sm">
                <p>
                  <a 
                    href="mailto:info@dfwit.org"
                    className="hover:text-white transition-colors"
                  >
                    info@dfwit.org
                  </a>
                </p>
                <p>Dallas-Fort Worth, TX</p>
                <p>
                  <a 
                    href="https://dfwit.org/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    dfwit.org
                  </a>
                </p>
              </div>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-10 pt-8 text-center text-slate-500 text-sm">
            © 2026 DFW IT Association. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}