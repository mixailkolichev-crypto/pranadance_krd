import { Award, HeartHandshake, Smile, Layers, UserCheck, Baby, Wallet, MapPin } from 'lucide-react';

export const WhyChooseUs = () => {
  const reasons = [
    {
      icon: Award,
      title: 'Опытные тренеры',
      desc: 'Сертифицированные мастера спорта, чемпионы соревнований и профессиональные хореографы, для которых безопасность учеников стоит на первом месте.'
    },
    {
      icon: HeartHandshake,
      title: 'Внимательный подход',
      desc: 'Мини-группы позволяют тренеру уделить время каждой ученице, подстраховать на трюках и выстроить комфортную прогрессию нагрузок.'
    },
    {
      icon: Smile,
      title: 'Поддерживающая атмосфера',
      desc: 'Уютное женское пространство. Никакой конкуренции или оценивающих взглядов — только искренняя поддержка и вдохновение.'
    },
    {
      icon: Layers,
      title: '10+ направлений под одной крышей',
      desc: 'От захватывающих дух обрывов на полотнах до пластичной чувственности High Heels и медитативной растяжки при свечах.'
    },
    {
      icon: UserCheck,
      title: 'Для уровня «с нуля»',
      desc: 'Специальные группы адаптации. Вам не нужна природная гибкость или сильные руки, чтобы начать заниматься.'
    },
    {
      icon: Baby,
      title: 'Детские группы',
      desc: 'Безопасная развивающая гимнастика для детей 6–16 лет со строгим соблюдением техники безопасности и подготовкой к турнирам.'
    },
    {
      icon: Wallet,
      title: 'Доступные цены',
      desc: 'Пробное занятие всего 400 ₽! Гибкая система абонементов с возможностью бесплатной заморозки и семейными скидками.'
    },
    {
      icon: MapPin,
      title: 'Удобная локация',
      desc: 'Студия находится по адресу: ул. Стасова 178/2 (2 этаж) в Краснодаре. Бесплатная парковка и удобный проезд на транспорте.'
    }
  ];

  const stats = [
    { number: '10+', label: 'Направлений танцев и воздуха' },
    { number: '6м', label: 'Высота потолков в залах' },
    { number: '150+', label: 'Отзывов на 5 звезд' },
    { number: '400₽', label: 'Пробное занятие' }
  ];

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]">
      {/* Background glow overlay */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-purple-900/15 rounded-full blur-[180px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[400px] h-[400px] bg-[#C4A484]/20 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3 block">
            Преимущества Prana
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-6">
            Почему девушки и родители <br />
            <span className="italic text-[#C4A484]">выбирают нашу студию</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Мы объединили эстетику премиального фитнес-клуба с профессиональным подходом спортивной академии гимнастики.
          </p>
        </div>

        {/* Reasons Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {reasons.map((r, idx) => {
            const IconComp = r.icon;
            return (
              <div
                key={idx}
                className="glass-panel p-6 rounded-3xl hover:border-[#D4AF37]/40 transition-all duration-300 group hover:-translate-y-1 relative bg-white/[0.02]"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#C4A484]/15 border border-[#C4A484]/25 flex items-center justify-center text-[#D4AF37] mb-5 group-hover:bg-[#D4AF37] group-hover:text-[#0A010F] transition-all shadow-lg">
                  <IconComp className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-serif font-bold text-white mb-2 group-hover:text-[#D4AF37] transition-colors">
                  {r.title}
                </h3>
                <p className="text-xs text-white/60 leading-relaxed font-light">
                  {r.desc}
                </p>
                <div className="absolute top-6 right-6 font-serif text-white/10 text-xl font-bold group-hover:text-[#D4AF37]/20 transition-colors">
                  0{idx + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Animated Statistics Banner */}
        <div className="mt-20 p-8 sm:p-12 glass-panel-gold rounded-3xl border border-[#D4AF37]/30 shadow-[0_0_50px_rgba(212,175,55,0.1)]">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
            {stats.map((st, sIdx) => (
              <div key={sIdx} className={`text-center flex flex-col justify-center ${sIdx > 0 ? 'pt-6 lg:pt-0' : ''}`}>
                <div className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold gold-gradient-text tracking-tight">
                  {st.number}
                </div>
                <div className="text-xs uppercase tracking-widest text-[#C4A484] font-medium mt-2">
                  {st.label}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
