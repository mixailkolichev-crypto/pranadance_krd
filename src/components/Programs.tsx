import { useState } from 'react';
import { Clock, Flame, ArrowRight, CheckCircle2 } from 'lucide-react';
import { programsData } from '../data/programsData';
import { Program } from '../types';

interface ProgramsProps {
  onOpenBooking: (programId?: string) => void;
}

export const Programs = ({ onOpenBooking }: ProgramsProps) => {
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [selectedProgram, setSelectedProgram] = useState<Program | null>(null);

  const filterCategories = [
    { id: 'all', label: 'Все направления (10)' },
    { id: 'aerial', label: 'Воздух и пилон' },
    { id: 'dance', label: 'Танцы и пластика' },
    { id: 'fitness', label: 'Растяжка и акро' },
    { id: 'kids', label: 'Дети и подростки' }
  ];

  const filteredPrograms = activeFilter === 'all'
    ? programsData
    : programsData.filter(p => p.category === activeFilter);

  return (
    <section id="programs" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]/90 border-t border-white/5">
      {/* Ambient blurs */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-900/15 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-[400px] h-[400px] bg-[#C4A484]/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2 block">
              Выбирайте свою практику
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif tracking-tight">
              Программы и <span className="italic text-[#C4A484]">занятия</span>
            </h2>
          </div>

          {/* Frosted Filter Pills */}
          <div className="flex flex-wrap gap-2 glass-panel p-1.5 rounded-xl border border-white/10 w-fit">
            {filterCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveFilter(cat.id)}
                className={`px-4 py-2 rounded-lg text-xs font-medium uppercase tracking-wider transition-all ${
                  activeFilter === cat.id
                    ? 'bg-[#D4AF37] text-[#0A010F] font-bold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => (
            <div
              key={prog.id}
              className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#D4AF37]/40 transition-all duration-300 shadow-xl hover:-translate-y-1 bg-white/[0.03]"
            >
              <div>
                {/* Image & Badges */}
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={prog.image}
                    alt={prog.title}
                    className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-85"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A010F] via-transparent to-transparent opacity-90" />
                  
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-start gap-2">
                    <span className="px-3 py-1 bg-[#0A010F]/80 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 text-[10px] font-semibold uppercase tracking-wider rounded-full">
                      {prog.difficulty}
                    </span>
                    <span className="px-3 py-1 bg-[#C4A484]/20 backdrop-blur-md text-white border border-white/10 text-[10px] font-semibold rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#C4A484]" />
                      {prog.duration}
                    </span>
                  </div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors leading-tight">
                      {prog.title}
                    </h3>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 pt-4 space-y-4">
                  <p className="text-xs text-white/70 leading-relaxed min-h-[2.5rem]">
                    {prog.shortDescription}
                  </p>

                  {/* Benefits */}
                  <div className="space-y-2 border-t border-white/10 pt-4">
                    <div className="text-[10px] uppercase tracking-widest text-[#C4A484] font-semibold">Главные эффекты:</div>
                    <div className="grid grid-cols-1 gap-1.5">
                      {prog.benefits.slice(0, 3).map((benefit, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2 text-xs text-white/80">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                          <span className="truncate">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {prog.calories && (
                    <div className="flex items-center gap-1.5 text-[11px] text-[#C4A484] font-mono pt-1">
                      <Flame className="w-3.5 h-3.5 text-amber-500" />
                      <span>Расход: ~{prog.calories}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Card Footer actions */}
              <div className="p-6 pt-0 flex items-center gap-3 mt-4">
                <button
                  onClick={() => setSelectedProgram(prog)}
                  className="flex-1 py-3 glass-panel hover:bg-white/10 text-white font-semibold text-[11px] uppercase tracking-wider rounded-lg transition-all text-center"
                >
                  Подробнее
                </button>
                <button
                  onClick={() => onOpenBooking(prog.id)}
                  className="flex-1 py-3 bg-[#D4AF37] hover:brightness-110 text-[#0A010F] font-bold text-[11px] uppercase tracking-wider rounded-lg transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] flex items-center justify-center gap-1"
                >
                  <span>Запись</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Bottom Banner */}
        <div className="mt-16 p-8 glass-panel-gold rounded-3xl text-center flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#D4AF37]/30">
          <div className="text-left">
            <h3 className="text-2xl font-serif text-white italic">Не знаете, какое направление выбрать?</h3>
            <p className="text-xs text-white/70 mt-1 max-w-xl">
              Запишитесь на пробное занятие всего за 400 ₽! Тренеры проконсультируют вас и помогут составить комфортное личное расписание практик.
            </p>
          </div>
          <button
            onClick={() => onOpenBooking()}
            className="px-8 py-4 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-widest rounded shrink-0 hover:scale-102 transition-all shadow-xl"
          >
            Пробный урок за 400 ₽
          </button>
        </div>

      </div>

      {/* Program Detail Modal */}
      {selectedProgram && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-2xl bg-[#0A010F] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl glass-panel max-h-[90vh] flex flex-col">
            
            <div className="relative h-64 shrink-0">
              <img src={selectedProgram.image} alt={selectedProgram.title} className="w-full h-full object-cover brightness-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A010F] via-transparent to-transparent" />
              <button
                onClick={() => setSelectedProgram(null)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[#D4AF37] hover:text-black transition-colors"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-[10px] uppercase tracking-widest text-[#C4A484] font-semibold block mb-1">
                  {selectedProgram.difficulty} · {selectedProgram.duration}
                </span>
                <h3 className="text-3xl font-serif font-bold text-white">{selectedProgram.title}</h3>
              </div>
            </div>

            <div className="p-6 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold mb-2">О программе</h4>
                <p className="text-sm text-white/80 leading-relaxed font-light">{selectedProgram.fullDescription}</p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold mb-3">Результаты тренировок</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {selectedProgram.benefits.map((b, bIdx) => (
                    <div key={bIdx} className="flex items-start gap-2 text-xs text-white/90 bg-white/5 p-3 rounded-xl border border-white/5">
                      <CheckCircle2 className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-[#C4A484]/10 p-4 rounded-xl border border-[#C4A484]/20">
                <div className="text-xs font-bold text-[#D4AF37] mb-1">Ориентировочные группы в расписании:</div>
                <div className="flex flex-wrap gap-2">
                  {selectedProgram.scheduleHints.map((sh, sIdx) => (
                    <span key={sIdx} className="px-2.5 py-1 bg-white/5 rounded text-[11px] text-white/80 border border-white/10">
                      {sh}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex gap-4 shrink-0 mt-auto">
              <button
                onClick={() => setSelectedProgram(null)}
                className="flex-1 py-3.5 glass-panel text-white font-semibold text-xs uppercase tracking-wider rounded-xl hover:bg-white/10 transition-all"
              >
                Закрыть
              </button>
              <button
                onClick={() => {
                  const id = selectedProgram.id;
                  setSelectedProgram(null);
                  onOpenBooking(id);
                }}
                className="flex-1 py-3.5 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-wider rounded-xl hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Записаться на это направление (400 ₽)
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
