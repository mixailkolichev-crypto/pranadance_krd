import { useState } from 'react';
import { Instagram, Award, Sparkles, MessageSquare } from 'lucide-react';
import { coachesData } from '../data/coachesData';
import { Coach } from '../types';

interface CoachesProps {
  onOpenBooking: (programId?: string) => void;
}

export const Coaches = ({ onOpenBooking }: CoachesProps) => {
  const [selectedCoach, setSelectedCoach] = useState<Coach | null>(null);

  return (
    <section id="coaches" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]">
      {/* Glow */}
      <div className="absolute top-1/3 right-0 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[400px] h-[400px] bg-[#C4A484]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3 block">
            Наши наставники и вдохновители
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-4">
            Команда <span className="italic text-[#C4A484]">тренеров</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Каждый тренер студии Prana — не просто титулованный спортсмен, но чуткий педагог, заботящийся о безопасной анатомии и внутреннем комфорте учениц.
          </p>
        </div>

        {/* Coaches Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {coachesData.map((coach) => (
            <div
              key={coach.id}
              className="glass-panel rounded-3xl overflow-hidden flex flex-col justify-between group hover:border-[#D4AF37]/40 transition-all duration-300 shadow-2xl bg-white/[0.02]"
            >
              <div>
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={coach.image}
                    alt={coach.name}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 brightness-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A010F] via-[#0A010F]/30 to-transparent" />
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-black/70 backdrop-blur-md text-[#D4AF37] border border-[#D4AF37]/30 rounded-full text-[10px] font-bold uppercase tracking-wider flex items-center gap-1">
                      <Award className="w-3 h-3 text-[#D4AF37]" />
                      <span>{coach.experience.split('·')[0]}</span>
                    </span>
                  </div>

                  {/* Name overlay */}
                  <div className="absolute bottom-4 left-6 right-6">
                    <span className="text-[11px] uppercase tracking-widest text-[#C4A484] font-semibold block mb-1">
                      {coach.role}
                    </span>
                    <h3 className="text-3xl font-serif font-bold text-white group-hover:text-[#D4AF37] transition-colors">
                      {coach.name}
                    </h3>
                  </div>
                </div>

                {/* Details */}
                <div className="p-6 space-y-4">
                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Направления:</div>
                    <p className="text-xs font-medium text-white/90">{coach.specialty}</p>
                  </div>

                  <div>
                    <div className="text-[10px] uppercase tracking-wider text-white/40 mb-1">Стиль ведения тренировок:</div>
                    <p className="text-xs text-[#C4A484] italic font-serif sm:text-sm">"{coach.personalStyle}"</p>
                  </div>

                  {/* Directions list */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {coach.directions.map((dir, dIdx) => (
                      <span key={dIdx} className="px-2.5 py-1 bg-white/5 rounded-full text-[10px] text-white/70 border border-white/10">
                        {dir}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="p-6 pt-0 flex items-center gap-3 mt-2">
                <button
                  onClick={() => setSelectedCoach(coach)}
                  className="flex-1 py-3 glass-panel hover:bg-white/10 text-white font-semibold text-xs uppercase tracking-wider rounded-xl transition-all text-center flex items-center justify-center gap-1.5"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-[#C4A484]" />
                  <span>Об авторе</span>
                </button>
                <button
                  onClick={() => onOpenBooking()}
                  className="flex-1 py-3 bg-[#D4AF37] hover:brightness-110 text-[#0A010F] font-bold text-xs uppercase tracking-wider rounded-xl transition-all shadow-[0_0_15px_rgba(212,175,55,0.25)] text-center"
                >
                  Записаться к {coach.name}
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Coach Detail Modal */}
      {selectedCoach && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="relative w-full max-w-xl bg-[#0A010F] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl glass-panel max-h-[90vh] flex flex-col">
            
            <div className="p-6 border-b border-white/10 flex justify-between items-center bg-white/5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-[#D4AF37]">
                  <img src={selectedCoach.image} alt={selectedCoach.name} className="w-full h-full object-cover" />
                </div>
                <div>
                  <h3 className="text-xl font-serif font-bold text-white">Тренер {selectedCoach.name}</h3>
                  <span className="text-[10px] uppercase tracking-wider text-[#C4A484]">{selectedCoach.role}</span>
                </div>
              </div>
              <button
                onClick={() => setSelectedCoach(null)}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-white transition-colors text-sm"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6 overflow-y-auto">
              <div className="glass-panel-gold p-5 rounded-2xl border border-[#D4AF37]/30 relative">
                <Sparkles className="w-4 h-4 text-[#D4AF37] absolute top-4 right-4" />
                <p className="font-serif italic text-base sm:text-lg text-white leading-relaxed">
                  "{selectedCoach.quote}"
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold mb-2">Достижения и опыт</h4>
                <p className="text-xs text-white/80">{selectedCoach.experience}</p>
                <p className="text-xs text-white/60 mt-1">{selectedCoach.specialty}</p>
              </div>

              <div className="flex items-center justify-between p-4 glass-panel rounded-xl">
                <span className="text-xs text-white/70">Instagram тренера:</span>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 rounded-lg text-xs font-bold text-white flex items-center gap-1.5 shadow-md hover:opacity-90"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>{selectedCoach.instagram}</span>
                </a>
              </div>
            </div>

            <div className="p-6 pt-0 mt-auto shrink-0">
              <button
                onClick={() => {
                  setSelectedCoach(null);
                  onOpenBooking();
                }}
                className="w-full py-4 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-widest rounded-xl hover:brightness-110 shadow-[0_0_20px_rgba(212,175,55,0.4)] transition-all"
              >
                Записаться на занятие к {selectedCoach.name} (400 ₽)
              </button>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
