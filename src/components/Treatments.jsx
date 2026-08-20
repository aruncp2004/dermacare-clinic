import { ArrowRight } from 'lucide-react';

const treatments = [
  {
    title: 'Acne Treatment',
    description: 'Advanced acne treatment including chemical peels, laser therapy and medicated skincare for clear, blemish-free skin.',
    duration: '45–60 min',
    price: 'From ₹1,500',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=400&q=80',
  },
  {
    title: 'Skin Brightening',
    description: 'Glow-enhancing treatments including Vitamin C therapy, microdermabrasion and brightening peels for radiant skin.',
    duration: '60 min',
    price: 'From ₹2,000',
    image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=400&q=80',
  },
  {
    title: 'Hair Loss Treatment',
    description: 'PRP therapy, mesotherapy and medicated treatments to combat hair thinning and promote healthy hair regrowth.',
    duration: '60–90 min',
    price: 'From ₹3,500',
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=400&q=80',
  },
  {
    title: 'Anti-Ageing Treatment',
    description: 'Botox, fillers and collagen-boosting treatments to reduce fine lines, wrinkles and restore youthful skin.',
    duration: '30–60 min',
    price: 'From ₹5,000',
    image: 'https://images.unsplash.com/photo-1559599101-f09722fb4948?w=400&q=80',
  },
  {
    title: 'Laser Hair Removal',
    description: 'Permanent hair reduction using advanced laser technology for smooth, hair-free skin on face and body.',
    duration: '30–60 min',
    price: 'From ₹2,500',
    image: 'https://images.unsplash.com/photo-1532886927540-8f10e7c2fdab?w=400&q=80',
  },
  {
    title: 'Psoriasis & Eczema',
    description: 'Specialist treatment for chronic skin conditions including psoriasis, eczema and dermatitis with long-term management.',
    duration: '30–45 min',
    price: 'From ₹1,000',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=400&q=80',
  },
];

export default function Treatments() {
  const handleWA = () => window.open('https://wa.me/919498096306?text=Hi, I would like to book a skin consultation at DermaCare Clinic.', '_blank');

  return (
    <section id="treatments" className="section-pad bg-slate-50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Our Services</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mb-4">
            Skin & Hair Treatments
          </h2>
          <p className="text-slate-500 text-base max-w-xl mx-auto leading-relaxed">
            Advanced dermatology treatments for all skin types and conditions — delivered by certified specialists using the latest technology.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {treatments.map((t) => (
            <div key={t.title} className="treatment-card">
              <div className="w-full h-44 overflow-hidden">
                <img src={t.image} alt={t.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.target.parentElement.style.background = '#fff1f2';
                    e.target.style.display = 'none';
                  }} />
              </div>
              <div className="p-5">
                <h3 className="font-display font-bold text-slate-900 text-base mb-2">{t.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-4">{t.description}</p>
                <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                  <div>
                    <p className="text-rose-600 font-semibold text-sm">{t.price}</p>
                    <p className="text-slate-400 text-xs">{t.duration}</p>
                  </div>
                  <button onClick={handleWA} className="flex items-center gap-1 text-xs font-semibold text-rose-600 hover:text-rose-700 transition-colors">
                    Book <ArrowRight size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <button onClick={handleWA} className="btn-primary px-8 py-3.5">
            Book a Free Consultation <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
