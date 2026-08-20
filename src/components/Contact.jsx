import { Phone, MessageCircle, Mail, MapPin, Clock } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Get In Touch</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mb-4">
            Book Your Consultation
          </h2>
          <p className="text-slate-500 text-base max-w-lg mx-auto">
            Reach us on WhatsApp for the fastest appointment booking. We respond within minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <div className="space-y-4">
            {[
              { icon: MessageCircle, label: 'WhatsApp', value: '+91 94980 96306', sub: 'Book appointments instantly', href: 'https://wa.me/919498096306?text=Hi, I would like to book a consultation at DermaCare Clinic.', color: '#25D366', bg: '#f0fdf4', border: '#bbf7d0' },
              { icon: Phone, label: 'Phone', value: '+91 94980 96306', sub: 'Mon–Sat, 9AM–7PM', href: 'tel:+919498096306', color: '#e11d48', bg: '#fff1f2', border: '#fecdd3' },
              { icon: Mail, label: 'Email', value: 'info@dermacare.clinic', sub: 'For detailed enquiries', href: 'mailto:info@dermacare.clinic', color: '#7c3aed', bg: '#f5f3ff', border: '#ddd6fe' },
              { icon: MapPin, label: 'Address', value: '45 Poes Garden, Teynampet', sub: 'Chennai, Tamil Nadu 600018', href: 'https://maps.google.com', color: '#dc2626', bg: '#fef2f2', border: '#fecaca' },
            ].map((c) => {
              const Icon = c.icon;
              return (
                <a key={c.label} href={c.href} target={c.label !== 'Phone' ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex gap-4 items-start p-4 sm:p-5 rounded-xl border transition-all hover:shadow-md"
                  style={{ background: c.bg, borderColor: c.border }}>
                  <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: c.color + '15', border: `1px solid ${c.color}30` }}>
                    <Icon size={19} style={{ color: c.color }} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">{c.label}</p>
                    <p className="font-display font-semibold text-slate-900 text-sm">{c.value}</p>
                    <p className="text-slate-500 text-xs mt-0.5">{c.sub}</p>
                  </div>
                </a>
              );
            })}

            <div className="p-4 sm:p-5 rounded-xl border border-slate-100 bg-slate-50">
              <div className="flex items-center gap-2 mb-3">
                <Clock size={16} className="text-rose-600" />
                <p className="font-display font-semibold text-slate-900 text-sm">Clinic Hours</p>
              </div>
              <div className="space-y-1.5">
                {[
                  { day: 'Monday – Friday', hours: '9:00 AM – 7:00 PM' },
                  { day: 'Saturday', hours: '9:00 AM – 5:00 PM' },
                  { day: 'Sunday', hours: 'Closed' },
                ].map((h) => (
                  <div key={h.day} className="flex justify-between text-sm">
                    <span className="text-slate-500">{h.day}</span>
                    <span className={`font-medium ${h.hours === 'Closed' ? 'text-red-500' : 'text-slate-900'}`}>{h.hours}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="w-full h-56 sm:h-72 rounded-2xl overflow-hidden border border-slate-100 bg-rose-50 flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&q=80"
                alt="DermaCare Clinic location"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display='none'; }}
              />
            </div>

            <div className="bg-rose-600 rounded-2xl p-6 sm:p-7 text-white text-center">
              <p className="font-display font-bold text-xl sm:text-2xl mb-2">Ready to Book?</p>
              <p className="text-rose-200 text-sm mb-5 leading-relaxed">
                WhatsApp us your concern and we'll suggest the right treatment for you.
              </p>
              <a href="https://wa.me/919498096306?text=Hi, I would like to book a skin consultation at DermaCare Clinic."
                target="_blank" rel="noopener noreferrer"
                className="btn-white w-full justify-center py-3.5 text-base">
                <svg viewBox="0 0 32 32" width="20" height="20" fill="#25D366"><path d="M16.003 2.667C8.636 2.667 2.667 8.636 2.667 16c0 2.363.632 4.573 1.732 6.484L2.667 29.333l7.07-1.854A13.267 13.267 0 0 0 16.003 29.333c7.364 0 13.33-5.97 13.33-13.333S23.367 2.667 16.003 2.667zm0 24A10.614 10.614 0 0 1 10.3 25.04l-.38-.226-3.938 1.032.99-3.848-.247-.396A10.614 10.614 0 0 1 5.334 16c0-5.884 4.787-10.667 10.669-10.667S26.669 10.116 26.669 16 21.885 26.667 16.003 26.667zm5.834-7.976c-.32-.16-1.892-.933-2.185-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-.013 1.253-.293.107-.16.32-.48.16-.32-.16-1.35-.498-2.572-1.587-.951-.848-1.592-1.895-1.778-2.215-.186-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.733-.986-2.373-.26-.626-.523-.54-.72-.55l-.613-.01c-.213 0-.56.08-.853.4-.293.32-1.12 1.093-1.12 2.666s1.147 3.093 1.307 3.307c.16.213 2.253 3.44 5.46 4.826.763.33 1.36.527 1.824.674.767.243 1.465.209 2.017.127.615-.092 1.892-.774 2.158-1.52.267-.747.267-1.387.187-1.52-.08-.133-.293-.213-.613-.373z"/></svg>
                Book via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
