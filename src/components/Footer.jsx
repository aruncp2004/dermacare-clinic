import { Phone, MessageCircle, MapPin } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <footer className="bg-slate-900 text-white pt-12 pb-6">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-lg bg-rose-600 flex items-center justify-center shrink-0">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="white">
                  <path d="M12 2a7 7 0 100 14A7 7 0 0012 2zm0 2a5 5 0 110 10A5 5 0 0112 4zm0 2a3 3 0 100 6 3 3 0 000-6zm-7 9a2 2 0 00-2 2v1h18v-1a2 2 0 00-2-2H5z"/>
                </svg>
              </div>
              <p className="font-display font-bold text-white text-sm">DermaCare Clinic</p>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed max-w-xs">
              Expert skin and hair treatments in Chennai by certified dermatologists.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Quick Links</p>
            <ul className="space-y-2.5">
              {[['Home','#home'],['Treatments','#treatments'],['About','#about'],['Reviews','#reviews'],['Contact','#contact']].map(([label, href]) => (
                <li key={href}>
                  <button onClick={() => scrollTo(href)} className="text-sm text-slate-400 hover:text-rose-400 transition-colors text-left">
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Treatments</p>
            <ul className="space-y-2.5">
              {['Acne Treatment','Skin Brightening','Hair Loss Treatment','Anti-Ageing','Laser Hair Removal','Psoriasis & Eczema'].map((t) => (
                <li key={t}>
                  <button onClick={() => scrollTo('#treatments')} className="text-sm text-slate-400 hover:text-rose-400 transition-colors text-left">
                    {t}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">Contact</p>
            <ul className="space-y-3">
              <li>
                <a href="https://wa.me/919498096306" target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-slate-400 hover:text-rose-400 transition-colors">
                  <MessageCircle size={14} className="shrink-0" /> WhatsApp Us
                </a>
              </li>
              <li>
                <a href="tel:+919498096306" className="flex items-center gap-2 text-sm text-slate-400 hover:text-rose-400 transition-colors">
                  <Phone size={14} className="shrink-0" /> +91 94980 96306
                </a>
              </li>
              <li>
                <div className="flex items-start gap-2 text-sm text-slate-400">
                  <MapPin size={14} className="shrink-0 mt-0.5" /> 45 Poes Garden, Teynampet, Chennai 600018
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <p>© {year} DermaCare Clinic. All rights reserved.</p>
          <p>Website by <a href="https://arunkumardev.vercel.app" target="_blank" rel="noopener noreferrer" className="text-rose-400 hover:text-rose-300 transition-colors">Arun Kumar</a></p>
        </div>
      </div>

      {/* WhatsApp float */}
      <a href="https://wa.me/919498096306?text=Hi, I would like to book a consultation at DermaCare Clinic."
        target="_blank" rel="noopener noreferrer"
        className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-50 rounded-full flex items-center justify-center shadow-xl hover:scale-110 transition-transform"
        style={{ background: '#25D366', width: '52px', height: '52px' }} aria-label="WhatsApp">
        <svg viewBox="0 0 32 32" width="26" height="26" fill="white"><path d="M16.003 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.363.632 4.573 1.732 6.484L2.667 29.333l7.07-1.854A13.267 13.267 0 0 0 16.003 29.333c7.364 0 13.33-5.97 13.33-13.333S23.367 2.667 16.003 2.667zm0 24A10.614 10.614 0 0 1 10.3 25.04l-.38-.226-3.938 1.032.99-3.848-.247-.396A10.614 10.614 0 0 1 5.334 16c0-5.884 4.787-10.667 10.669-10.667S26.669 10.116 26.669 16 21.885 26.667 16.003 26.667zm5.834-7.976c-.32-.16-1.892-.933-2.185-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-.013 1.253-.293.107-.16.32-.48.16-.32-.16-1.35-.498-2.572-1.587-.951-.848-1.592-1.895-1.778-2.215-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.626-.523-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.46 4.826.763.33 1.36.527 1.824.674.767.243 1.465.209 2.017.127.615-.092 1.892-.774 2.158-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/></svg>
      </a>
    </footer>
  );
}
