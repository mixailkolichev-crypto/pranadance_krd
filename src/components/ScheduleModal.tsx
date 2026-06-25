import { useState } from 'react';
import { Clock, MapPin, CheckCircle2, ArrowRight } from 'lucide-react';
import { scheduleData } from '../data/scheduleData';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBookItem: (programTitle: string) => void;
}

export const ScheduleModal = ({ isOpen, onClose, onBookItem }: ScheduleModalProps) => {
  const [selectedDay, setSelectedDay] = useState<'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Вс'>('Пн');

  if (!isOpen) return null;

  const days: Array<'Пн' | 'Вт' | 'Ср' | 'Чт' | 'Пт' | 'Сб' | 'Вс'> = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

  const dayItems = scheduleData.filter(s => s.day === selectedDay);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-[#0A010F] border border-[#D4AF37]/30 rounded-3xl overflow-hidden shadow-2xl glass-panel max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="p-6 sm:p-8 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-purple-950/40 via-[#0A010F] to-transparent shrink-0">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold block">
              Студия Prana Краснодар
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Расписание <span className="italic text-[#C4A484]">занятий</span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-white transition-colors text-base font-bold"
          >
            ✕
          </button>
        </div>

        {/* Day Selector Tabs */}
        <div className="px-6 py-4 border-b border-white/10 flex gap-2 overflow-x-auto no-scrollbar shrink-0 bg-white/[0.02]">
          {days.map((day) => (
            <button
              key={day}
              onClick={() => setSelectedDay(day)}
              className={`flex-1 min-w-[3.5rem] py-2.5 px-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all text-center shrink-0 ${
                selectedDay === day
                  ? 'bg-[#D4AF37] text-[#0A010F] shadow-[0_0_15px_rgba(212,175,55,0.3)] scale-105'
                  : 'glass-panel text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              {day}
            </button>
          ))}
        </div>

        {/* Schedule Items Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-4 flex-1">
          {dayItems.length === 0 ? (
            <div className="py-12 text-center text-white/50 font-light">
              На это время нет регулярных групповых тренировок. Доступны индивидуальные занятия и постановка свадебного танца по запросу.
            </div>
          ) : (
            dayItems.map((item) => (
              <div
                key={item.id}
                className="glass-panel p-5 rounded-2xl border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-[#D4AF37]/40 transition-all group bg-white/[0.01]"
              >
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl glass-panel-gold flex flex-col items-center justify-center text-[#D4AF37] shrink-0 border border-[#D4AF37]/30 font-mono font-bold text-base shadow-md">
                    <Clock className="w-3.5 h-3.5 text-[#C4A484] mb-0.5" />
                    <span>{item.time}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-white/10 rounded text-[#C4A484] font-medium">
                        {item.level}
                      </span>
                      {item.spotsLeft <= 2 && (
                        <span className="text-[9px] uppercase tracking-widest px-2 py-0.5 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded animate-pulse font-bold">
                          Осталось {item.spotsLeft} места
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-serif font-bold text-white mt-1 group-hover:text-[#D4AF37] transition-colors">
                      {item.programTitle}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-white/60 mt-1">
                      <span>Тренер <strong className="text-white font-medium">{item.coachName}</strong></span>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-[#C4A484]">
                        <MapPin className="w-3 h-3" />
                        {item.room}
                      </span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => {
                    onClose();
                    onBookItem(item.programTitle);
                  }}
                  className="px-6 py-3 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-widest rounded-xl hover:brightness-110 transition-all shadow-[0_0_15px_rgba(212,175,55,0.2)] shrink-0 flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <span>Запись</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="p-6 bg-white/5 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60 shrink-0">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-[#D4AF37]" />
            <span>Пробное занятие всего 400 ₽ на любое направление в расписании!</span>
          </div>
          <button
            onClick={onClose}
            className="text-[#D4AF37] hover:underline uppercase tracking-wider font-bold text-[10px]"
          >
            Закрыть расписание
          </button>
        </div>

      </div>
    </div>
  );
};
