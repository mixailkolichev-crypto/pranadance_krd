import { useState } from 'react';
import { Sparkles, CheckCircle2, Phone, Calendar } from 'lucide-react';
import { programsData } from '../data/programsData';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedProgramId?: string;
  preselectedTitle?: string;
}

export const BookingModal = ({ isOpen, onClose, preselectedProgramId, preselectedTitle }: BookingModalProps) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(preselectedProgramId || 'aerial-gymnastics');
  const [ageGroup, setAgeGroup] = useState('Взрослые (18+)');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xl animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-[#0A010F] border border-[#D4AF37]/40 rounded-3xl overflow-hidden shadow-2xl glass-panel p-6 sm:p-8">
        
        <button
          onClick={onClose}
          className="absolute top-6 right-6 w-9 h-9 rounded-full bg-white/10 hover:bg-[#D4AF37] hover:text-black flex items-center justify-center text-white transition-colors text-sm font-bold"
        >
          ✕
        </button>

        {submitted ? (
          <div className="py-10 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-green-500/20 border-2 border-green-500 text-green-400 flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(34,197,94,0.3)] animate-bounce">
              <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
            </div>
            <div className="space-y-2">
              <h3 className="text-3xl font-serif font-bold text-white">Заявка принята!</h3>
              <p className="text-sm text-white/80 max-w-sm mx-auto leading-relaxed font-light">
                Спасибо, <strong className="text-[#D4AF37]">{name || 'Гость'}</strong>! Администратор свяжется с вами по телефону или в WhatsApp по номеру <strong className="text-[#C4A484]">{phone}</strong> в течение 5 минут для подтверждения даты пробного занятия.
              </p>
            </div>
            <div className="glass-panel-gold p-4 rounded-2xl text-xs text-[#C4A484]">
              🎉 Специальная цена пробного занятия 400 ₽ зафиксирована за вами!
            </div>
            <button
              onClick={() => { setSubmitted(false); onClose(); }}
              className="w-full py-4 bg-[#D4AF37] text-[#0A010F] font-bold text-xs uppercase tracking-widest rounded-xl hover:brightness-110 shadow-lg"
            >
              Отлично, вернуться на сайт
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 glass-panel-gold rounded-full text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold mb-2">
                <Sparkles className="w-3 h-3" />
                <span>Специальное предложение</span>
              </div>
              <h2 className="text-3xl font-serif font-bold text-white">
                Запись на пробное <span className="text-[#D4AF37]">— 400 ₽</span>
              </h2>
              {preselectedTitle && (
                <p className="text-xs text-[#C4A484] mt-1">
                  Выбранное направление: <strong>{preselectedTitle}</strong>
                </p>
              )}
            </div>

            <div className="space-y-4 pt-2">
              <div>
                <label className="block text-[11px] uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Ваше имя *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Например: Екатерина"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3.5 glass-panel rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors bg-white/[0.03]"
                />
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Телефон / WhatsApp *
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-[#C4A484] absolute left-4 top-4" />
                  <input
                    type="tel"
                    required
                    placeholder="+7 (999) 000-00-00"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 glass-panel rounded-xl text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#D4AF37] transition-colors bg-white/[0.03]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Направление занятий
                </label>
                <select
                  value={programId}
                  onChange={(e) => setProgramId(e.target.value)}
                  className="w-full px-4 py-3.5 glass-panel rounded-xl text-sm text-white bg-[#0A010F] focus:outline-none focus:border-[#D4AF37] transition-colors"
                >
                  {programsData.map(p => (
                    <option key={p.id} value={p.id} className="bg-[#0A010F] text-white py-1">
                      {p.title} ({p.duration})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] uppercase tracking-wider text-white/70 mb-1.5 font-medium">
                  Возрастная группа
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {['Взрослые (18+)', 'Подростки (13-17)', 'Дети (6-12)'].map((group) => (
                    <button
                      key={group}
                      type="button"
                      onClick={() => setAgeGroup(group)}
                      className={`py-2 px-1 rounded-lg text-[10px] font-semibold uppercase tracking-wider transition-all border ${
                        ageGroup === group
                          ? 'bg-[#C4A484]/30 border-[#D4AF37] text-white shadow-md'
                          : 'glass-panel text-white/50 border-white/10 hover:text-white'
                      }`}
                    >
                      {group.split(' ')[0]}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <p className="text-[10px] text-white/40 leading-normal">
              Нажимая «Подтвердить запись», вы соглашаетесь на обработку персональных данных для оперативной связи администратора по расписанию.
            </p>

            <button
              type="submit"
              className="w-full py-4 bg-[#D4AF37] text-[#0A010F] font-extrabold text-xs uppercase tracking-[0.2em] rounded-xl hover:brightness-110 shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all flex items-center justify-center gap-2 mt-4 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Подтвердить запись за 400 ₽</span>
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
