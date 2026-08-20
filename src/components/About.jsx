import { CheckCircle } from 'lucide-react';

const points = [
  'MD qualified dermatologists with 8+ years experience',
  'Advanced laser and aesthetic technology',
  'Personalised treatment plans for every patient',
  'FDA approved treatments and products only',
  'Transparent pricing with no hidden costs',
  'Comfortable, private clinic environment',
];

export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden bg-rose-50">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80"
                alt="Dr. Priya Nair - DermaCare Clinic"
                className="w-full h-full object-cover"
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>
            <div className="absolute -bottom-4 -right-4 sm:bottom-4 sm:right-4 bg-rose-600 text-white rounded-2xl p-4 shadow-xl">
              <p className="font-display font-bold text-3xl leading-none">8+</p>
              <p className="text-rose-200 text-xs mt-1">Years Experience</p>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <span className="eyebrow">About Us</span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mb-4 leading-tight">
              Expert Skin Care From<br />Certified Dermatologists
            </h2>
            <p className="text-slate-500 text-base leading-relaxed mb-4">
              At DermaCare Clinic, we combine medical expertise with the latest aesthetic technology to deliver results-driven skin and hair treatments. Our dermatologists take time to understand your unique skin concerns and create personalised treatment plans.
            </p>
            <p className="text-slate-500 text-base leading-relaxed mb-7">
              From everyday skin concerns like acne and pigmentation to advanced aesthetic procedures — we provide evidence-based treatments in a safe, comfortable environment.
            </p>

            <ul className="space-y-3 mb-8">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-sm text-slate-700">
                  <CheckCircle size={17} className="text-rose-600 shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <button onClick={() => window.open('https://wa.me/919498096306', '_blank')} className="btn-primary px-7 py-3.5">
              Book a Consultation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
