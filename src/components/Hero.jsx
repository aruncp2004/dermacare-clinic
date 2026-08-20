import { ArrowRight, Star, Shield, Award } from 'lucide-react';

export default function Hero() {
  const handleWA = () => window.open('https://wa.me/919498096306?text=Hi, I would like to book a skin consultation at DermaCare Clinic.', '_blank');
  const scrollTo = (id) => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="relative pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden bg-gradient-to-br from-rose-50 via-white to-pink-50">
      <div className="absolute top-0 right-0 w-96 h-96 bg-rose-100/50 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-50/80 rounded-full blur-3xl pointer-events-none" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <div className="animate-fade-up opacity-0-start inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-2 mb-6">
              <span className="w-2 h-2 rounded-full bg-rose-500" />
              <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider">Chennai's Trusted Skin Clinic</span>
            </div>

            <h1 className="animate-fade-up opacity-0-start delay-100 font-display font-bold text-3xl sm:text-4xl md:text-5xl text-slate-900 leading-[1.1] mb-5">
              Healthy, Glowing Skin<br />
              <span className="text-rose-600">Starts With Us</span>
            </h1>

            <p className="animate-fade-up opacity-0-start delay-200 text-slate-500 text-base sm:text-lg leading-relaxed mb-8 max-w-lg">
              Expert dermatology care for skin, hair and nail conditions. Advanced treatments delivered by experienced dermatologists in a comfortable clinic environment.
            </p>

            <div className="animate-fade-up opacity-0-start delay-300 flex flex-col sm:flex-row gap-3 mb-10">
              <button onClick={handleWA} className="btn-primary text-base px-7 py-3.5 w-full sm:w-auto justify-center">
                Book Consultation <ArrowRight size={18} />
              </button>
              <button onClick={() => scrollTo('#treatments')} className="btn-outline text-base px-7 py-3.5 w-full sm:w-auto justify-center">
                Our Treatments
              </button>
            </div>

            <div className="animate-fade-up opacity-0-start delay-300 flex flex-wrap gap-4 sm:gap-6">
              {[
                { icon: Star, text: '4.9★ Rating', sub: '300+ Reviews' },
                { icon: Award, text: 'Certified Dermatologists', sub: 'MD Qualified' },
                { icon: Shield, text: 'Safe Treatments', sub: 'FDA Approved' },
              ].map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.text} className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-rose-50 border border-rose-100 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-rose-600" />
                    </div>
                    <div>
                      <p className="text-slate-900 text-xs font-semibold leading-none">{b.text}</p>
                      <p className="text-slate-400 text-[10px] mt-0.5">{b.sub}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="relative">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-rose-50">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800&q=80"
                alt="DermaCare Skin Clinic"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:bottom-4 sm:right-4 bg-white rounded-xl p-3 shadow-lg border border-rose-100">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-rose-600 flex items-center justify-center shrink-0">
                  <Star size={16} className="text-white fill-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-slate-900 text-sm">300+ Happy Patients</p>
                  <div className="flex gap-0.5 mt-0.5">
                    {[...Array(5)].map((_, i) => <Star key={i} size={10} className="text-yellow-400 fill-yellow-400" />)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
