import { Star } from 'lucide-react';

const reviews = [
  { name: 'Kavitha Rajan', location: 'Adyar, Chennai', rating: 5, text: 'My acne completely cleared after 3 sessions. Dr. Priya was thorough in explaining the treatment plan. Best dermatologist in Chennai!', treatment: 'Acne Treatment' },
  { name: 'Sunita Menon', location: 'Nungambakkam, Chennai', rating: 5, text: 'Excellent results with the skin brightening treatment. My skin looks 10 years younger. Very professional clinic.', treatment: 'Skin Brightening' },
  { name: 'Arjun Krishnan', location: 'Velachery, Chennai', rating: 5, text: 'PRP hair treatment worked wonders for my hair loss. Noticeable results within 2 months. Highly recommended!', treatment: 'Hair Loss Treatment' },
  { name: 'Deepa Suresh', location: 'Anna Nagar, Chennai', rating: 5, text: 'The laser hair removal was painless and effective. Staff were very professional and the clinic is spotlessly clean.', treatment: 'Laser Hair Removal' },
  { name: 'Ramesh Iyer', location: 'T. Nagar, Chennai', rating: 5, text: 'Been managing my psoriasis with DermaCare for 2 years now. Best specialist care I have received. Very understanding doctor.', treatment: 'Psoriasis Treatment' },
  { name: 'Lakshmi Patel', location: 'Porur, Chennai', rating: 5, text: 'Anti-ageing treatment gave amazing results. The doctor explained every step clearly. Transparent pricing with no surprises.', treatment: 'Anti-Ageing' },
];

export default function Reviews() {
  return (
    <section id="reviews" className="section-pad bg-rose-50">
      <div className="container">
        <div className="text-center mb-12">
          <span className="eyebrow">Patient Reviews</span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-slate-900 mb-4">
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className="flex gap-0.5">
              {[...Array(5)].map((_, i) => <Star key={i} size={18} className="text-yellow-400 fill-yellow-400" />)}
            </div>
            <span className="font-display font-bold text-slate-900">4.9</span>
            <span className="text-slate-400 text-sm">· 300+ reviews on Google</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r) => (
            <div key={r.name} className="review-card">
              <div className="flex gap-0.5 mb-3">
                {[...Array(r.rating)].map((_, i) => <Star key={i} size={14} className="text-yellow-400 fill-yellow-400" />)}
              </div>
              <p className="text-slate-600 text-sm leading-relaxed mb-4">"{r.text}"</p>
              <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                <div>
                  <p className="font-display font-semibold text-slate-900 text-sm">{r.name}</p>
                  <p className="text-slate-400 text-xs">{r.location}</p>
                </div>
                <span className="text-[10px] px-2 py-1 bg-rose-50 text-rose-600 rounded-full font-medium border border-rose-100">
                  {r.treatment}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
