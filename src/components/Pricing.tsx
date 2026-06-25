import { Check, Sparkles, HelpCircle } from 'lucide-react';
import { pricingData } from '../data/pricingData';

interface PricingProps {
  onOpenBooking: (programId?: string) => void;
}

export const Pricing = ({ onOpenBooking }: PricingProps) => {
  return (
    <section id="pricing" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]/95 border-t border-white/5">
      {/* blurs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#D4AF37]/8 rounded-full blur-[200px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-purple-900/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3 block">
            Прозрачные абонементы без скрытых доплат
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-4">
            Стоимость <span className="italic text-[#C4A484]">занятий</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Инвентарь, коврики и консультации тренеров включены в каждый абонемент. Возможна бесплатная заморозка на время отпуска или командировки.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {pricingData.map((plan) => (
            <div
              key={plan.id}
              className={`rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                plan.isPopular
                  ? 'glass-panel-gold border-2 border-[#D4AF37] shadow-[0_0_40px_rgba(212,175,55,0.2)] lg:-translate-y-2 z-10'
                  : 'glass-panel bg-white/[0.02] hover:border-[#D4AF37]/30 hover:-translate-y-1'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-[#D4AF37] text-[#0A010F] px-4 py-1 rounded-full text-[9px] font-extrabold uppercase tracking-[0.2em] shadow-lg flex items-center gap-1 whitespace-nowrap">
                  <Sparkles className="w-3 h-3 fill-current" />
                  <span>Хит продаж</span>
                </div>
              )}

              <div>
                <div className="text-[10px] uppercase tracking-widest text-[#C4A484] font-semibold mb-1">
                  {plan.classesCount}
                </div>
                <h3 className="text-xl font-serif font-bold text-white mb-3">
                  {plan.title}
                </h3>

                <div className="mb-4 pb-4 border-b border-white/10">
                  <div className="text-2xl sm:text-3xl font-serif font-extrabold text-[#D4AF37] tracking-tight">
                    {plan.price}
                  </div>
                  <p className="text-[11px] text-white/50 mt-1 min-h-[2rem]">
                    {plan.subtext}
                  </p>
                </div>

                {/* Features list */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex items-start gap-2 text-xs text-white/80 leading-normal">
                      <div className="w-4 h-4 rounded-full bg-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] shrink-0 mt-0.5">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </div>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => onOpenBooking()}
                className={`w-full py-3.5 px-4 rounded-xl text-xs uppercase tracking-widest font-bold transition-all shadow-lg ${
                  plan.isPopular
                    ? 'bg-[#D4AF37] text-[#0A010F] hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                    : plan.id === 'trial'
                    ? 'bg-gradient-to-r from-[#D4AF37] to-[#C4A484] text-[#0A010F] hover:brightness-110 font-extrabold animate-pulse'
                    : 'glass-panel text-white hover:bg-[#D4AF37] hover:text-[#0A010F] border border-white/15'
                }`}
              >
                {plan.ctaText}
              </button>
            </div>
          ))}
        </div>

        {/* FAQ note */}
        <div className="mt-16 text-center text-xs text-white/50 flex items-center justify-center gap-2">
          <HelpCircle className="w-4 h-4 text-[#C4A484]" />
          <span>Нужен корпоративный абонемент или семейная скидка для двоих детей? Звоните: </span>
          <a href="tel:+79034107870" className="text-[#D4AF37] underline font-semibold hover:text-white font-mono">
            +7 (903) 410-78-70
          </a>
        </div>

      </div>
    </section>
  );
};
