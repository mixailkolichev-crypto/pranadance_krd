import { Star, Users, Heart, Sparkles, ShieldCheck, Award } from 'lucide-react';
import { studioStats } from '../data/testimonialsData';

export const About = () => {
  const highlights = [
    {
      icon: Users,
      title: 'Женское комьюнити и поддержка',
      desc: 'Вдохновляющее пространство без осуждения, где каждая девушка поддерживает рост пластики и уверенность друг друга.'
    },
    {
      icon: Award,
      title: 'Команда звездных тренеров',
      desc: 'Мастера спорта, победители танцевальных чемпионатов и сертифицированные эксперты по безопасной биомеханике.'
    },
    {
      icon: Sparkles,
      title: 'Просторный зал с потолками 6м',
      desc: 'Высокие воздушные потолки, созданные специально для эффектных сбросов на полотнах, студийного света и эстетичных съемок.'
    },
    {
      icon: ShieldCheck,
      title: 'Абсолютная безопасность',
      desc: 'Толстые профессиональные маты, сертифицированные крепления из нержавеющей стали и пошаговая методика обучения.'
    }
  ];

  return (
    <section id="about" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/3 right-[-100px] w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-[-100px] w-[350px] h-[350px] bg-[#C4A484]/15 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Photography Showcase Grid */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <div className="rounded-2xl overflow-hidden glass-panel p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=80"
                  alt="Тренировки воздушной гимнастики в Prana"
                  className="w-full h-64 object-cover rounded-xl hover:scale-105 transition-transform duration-500 brightness-90"
                />
              </div>
              <div className="glass-panel-gold p-6 rounded-2xl flex flex-col justify-center text-center">
                <div className="flex justify-center text-[#D4AF37] mb-2 gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <div className="text-3xl font-serif font-bold text-white">{studioStats.rating} <span className="text-sm text-[#C4A484]">{studioStats.maxScore}</span></div>
                <div className="text-[11px] uppercase tracking-widest text-[#C4A484] mt-1 font-semibold">Более {studioStats.reviewsCount} отзывов</div>
              </div>
            </div>

            <div className="space-y-4 pt-8">
              <div className="glass-panel p-6 rounded-2xl border border-purple-500/20 text-center">
                <Heart className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                <h4 className="text-lg font-serif italic text-white">Женская энергия</h4>
                <p className="text-xs text-white/60 mt-1">Группы для взрослых и детей</p>
              </div>
              <div className="rounded-2xl overflow-hidden glass-panel p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=700&q=80"
                  alt="Чувственная атмосфера стрип-пластики"
                  className="w-full h-64 object-cover rounded-xl hover:scale-105 transition-transform duration-500 brightness-90"
                />
              </div>
            </div>

            {/* Absolute Decorative Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-panel bg-[#0A010F]/90 px-6 py-4 rounded-full border border-[#D4AF37]/40 shadow-2xl hidden sm:flex items-center gap-3 whitespace-nowrap z-10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-ping" />
              <span className="text-xs uppercase tracking-[0.2em] font-bold gold-gradient-text">Краснодар · ул. Стасова 178/2</span>
            </div>
          </div>

          {/* Right Column - Brand Story & Values */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3">
              О студии Prana
            </span>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-6 leading-tight tracking-tight">
              Пространство <span className="italic text-[#C4A484]">уверенности,</span> <br />
              грации и преображения
            </h2>

            <p className="text-white/70 text-base leading-relaxed mb-8 font-light">
              Студия **Prana** в Краснодаре была создана с особой миссией: подарить девушкам, женщинам и детям уютное место, где спортивная выносливость соединяется с чувственной эстетикой. Пришли ли вы на первое в жизни занятие по растяжке или выполняете сложные обрывы на полотнах — наша атмосфера окутает вас поддержкой и вдохновением.
            </p>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-2">
              {highlights.map((item, idx) => {
                const IconComponent = item.icon;
                return (
                  <div key={idx} className="glass-panel p-5 rounded-2xl hover:border-[#D4AF37]/30 transition-all group">
                    <div className="w-10 h-10 rounded-xl bg-[#C4A484]/15 flex items-center justify-center text-[#D4AF37] mb-3 group-hover:bg-[#D4AF37] group-hover:text-[#0A010F] transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <h3 className="text-base font-serif font-bold text-white mb-1.5">{item.title}</h3>
                    <p className="text-xs text-white/60 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="mt-10 p-5 glass-panel-gold rounded-xl flex items-center justify-between">
              <div className="text-xs text-[#C4A484]">
                <strong className="text-white block font-medium">Индивидуальные тренировки и VIP</strong>
                Персональная постановка свадебного танца или ускоренная растяжка 1-на-1.
              </div>
              <a
                href="#pricing"
                className="px-5 py-2.5 bg-[#D4AF37] text-[#0A010F] font-bold text-[10px] uppercase tracking-widest rounded shrink-0 hover:brightness-110 transition-all ml-4"
              >
                Абонементы
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
