import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Treatments', href: '#treatments' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleClick = (e, href) => {
    e.preventDefault();
    setMenuOpen(false);
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-rose-50 py-3' : 'bg-white py-4'
      }`}>
        <div className="container flex items-center justify-between">
          <a href="#home" onClick={(e) => handleClick(e, '#home')} className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-600 flex items-center justify-center shrink-0">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                <path d="M12 2a7 7 0 100 14A7 7 0 0012 2zm0 2a5 5 0 110 10A5 5 0 0112 4zm0 2a3 3 0 100 6 3 3 0 000-6zm-7 9a2 2 0 00-2 2v1h18v-1a2 2 0 00-2-2H5z"/>
              </svg>
            </div>
            <div>
              <p className="font-display font-bold text-slate-900 text-sm leading-none">DermaCare</p>
              <p className="text-rose-600 text-[10px] font-medium">Skin & Hair Clinic</p>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)}
                className="text-sm font-medium text-slate-500 hover:text-rose-600 transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a href="tel:+919498096306" className="flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-rose-600 transition-colors">
              <Phone size={14} /> +91 94980 96306
            </a>
            <a href="https://wa.me/919498096306" target="_blank" rel="noopener noreferrer" className="btn-primary text-sm px-5 py-2.5">
              Book Consultation
            </a>
          </div>

          <button className="md:hidden text-slate-600 p-1" onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div className={`fixed inset-0 z-40 md:hidden transition-all duration-300 ${menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}>
        <div className="absolute inset-0 bg-black/30" onClick={() => setMenuOpen(false)} />
        <div className={`absolute top-0 right-0 h-full w-72 bg-white shadow-2xl transition-transform duration-300 ${menuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col pt-20 px-6 gap-1">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={(e) => handleClick(e, link.href)}
                className="text-base font-semibold text-slate-700 py-3 border-b border-slate-100 hover:text-rose-600 transition-colors">
                {link.label}
              </a>
            ))}
            <div className="mt-6 space-y-3">
              <a href="tel:+919498096306" className="flex items-center justify-center gap-2 w-full py-3 rounded-full border border-slate-200 text-slate-600 text-sm font-semibold">
                <Phone size={15} /> Call Us
              </a>
              <a href="https://wa.me/919498096306" target="_blank" rel="noopener noreferrer" className="btn-primary w-full justify-center">
                Book Consultation
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
