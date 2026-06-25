import { Sparkles, ArrowRight, Play } from 'lucide-react';

interface HeroProps {
  onOpenBooking: (programId?: string) => void;
  onOpenSchedule: () => void;
}

export const Hero = ({ onOpenBooking, onOpenSchedule }: HeroProps) => {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center px-4 sm:px-6 lg:px-10 overflow-hidden pt-6 pb-16">
      {/* Background Frosted Glowing Orbs */}
      <div className="absolute top-[-100px] left-[-100px] w-[500px] h-[500px] bg-purple-900/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-50px] right-[-100px] w-[450px] h-[450px] bg-[#C4A484]/25 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#D4AF37]/10 rounded-full blur-[160px] pointer-events-none" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column - Typography & CTAs */}
        <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left">
          
          <div className="mb-6 inline-flex items-center gap-2 px-4 py-1.5 glass-panel rounded-full mx-auto lg:mx-0 shadow-[0_0_20px_rgba(212,175,55,0.15)] w-fit">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] animate-pulse" />
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#C4A484] font-semibold">
              Главное пространство танца и воздуха в Краснодаре
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif leading-[1.08] mb-6 italic tracking-tight">
            Раскройте свою <br className="hidden sm:block" />
            <span className="text-[#C4A484] not-italic font-normal">силу, грацию</span> <br />
            <span className="gold-gradient-text not-italic font-semibold">& свободу</span>
          </h1>

          <p className="text-base sm:text-lg text-white/70 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed font-light">
            Танцы, воздушная гимнастика и преображение тела в Краснодаре. Поддерживающее женское пространство уверенности для начинающих и продвинутых, взрослых и детей.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => onOpenBooking()}
              className="px-8 sm:px-10 py-4 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:brightness-110 active:scale-98 transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2 group"
            >
              <span>Записаться на пробное</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onOpenSchedule}
              className="px-8 sm:px-10 py-4 glass-panel border border-[#D4AF37]/50 text-[#D4AF37] font-bold text-xs uppercase tracking-[0.2em] rounded-sm hover:bg-[#D4AF37]/10 transition-all flex items-center justify-center gap-2"
            >
              <span>Смотреть расписание</span>
            </button>
          </div>

          {/* Frosted Stats Bar */}
          <div className="mt-14 grid grid-cols-3 gap-6 sm:gap-10 border-t border-white/10 pt-8 max-w-lg mx-auto lg:mx-0">
            <div>
              <div className="text-2xl sm:text-3xl font-serif text-[#C4A484] font-semibold">4.9<span className="text-sm text-white/40">/5</span></div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">Рейтинг студии</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif text-[#C4A484] font-semibold">150+</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">Отзывов 5 звезд</div>
            </div>
            <div>
              <div className="text-2xl sm:text-3xl font-serif text-[#C4A484] font-semibold">6м</div>
              <div className="text-[10px] uppercase tracking-[0.18em] text-white/50 mt-1">Высота потолков</div>
            </div>
          </div>

        </div>

        {/* Right Column - Frosted Glass Showcase Widget */}
        <div className="lg:col-span-5 flex flex-col gap-6 relative">
          
          {/* Main Visual Glass Card */}
          <div className="relative rounded-3xl overflow-hidden glass-panel p-3 sm:p-4 shadow-[0_20px_50px_rgba(0,0,0,0.8)] border border-white/15">
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=1000&q=80"
                alt="Воздушная гимнастика в студии Prana Краснодар"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A010F] via-transparent to-transparent opacity-80" />
              
              {/* Overlay Badge */}
              <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
                <div>
                  <span className="px-3 py-1 bg-[#D4AF37] text-[#0A010F] text-[9px] font-bold uppercase tracking-widest rounded-full mb-2 inline-block">
                    Воздух и Стрип-пластика
                  </span>
                  <h3 className="text-2xl font-serif text-white italic">Женская сила и грация</h3>
                  <p className="text-xs text-white/70 mt-1">ул. Стасова 178/2, Краснодар</p>
                </div>
                <button
                  onClick={() => onOpenBooking('aerial-gymnastics')}
                  className="w-12 h-12 rounded-full glass-panel-gold flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37] hover:text-[#0A010F] transition-all shrink-0"
                  title="Записаться на это направление"
                >
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Floating Frosted Pill - Quick Direction Highlights */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 flex items-center justify-between shadow-xl backdrop-blur-2xl">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-[#C4A484]/20 rounded-xl border border-[#C4A484]/30 flex items-center justify-center text-[#C4A484] font-serif text-lg font-bold">
                🪶
              </div>
              <div>
                <div className="text-xs font-bold text-white tracking-wide">Пробный урок — 400 ₽</div>
                <div className="text-[10px] text-[#C4A484] mt-0.5">Для взрослых и детских групп</div>
              </div>
            </div>
            <button
              onClick={() => onOpenBooking()}
              className="px-4 py-2 bg-white/10 hover:bg-[#D4AF37] hover:text-[#0A010F] text-xs font-bold uppercase tracking-wider rounded transition-all text-[#D4AF37]"
            >
              Начать
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
