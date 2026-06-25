import { Heart, Instagram, Send, Phone, MapPin } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="border-t border-white/10 backdrop-blur-xl bg-[#0A010F] pt-16 pb-12 px-4 sm:px-6 lg:px-10 z-20 text-white/70">
      <div className="max-w-7xl mx-auto">
        
        {/* Top grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-white/10">
          
          {/* Col 1 */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full border-2 border-[#D4AF37] flex items-center justify-center">
                <span className="text-[#D4AF37] font-serif font-bold text-xs">P</span>
              </div>
              <span className="text-2xl font-light tracking-[0.3em] text-[#D4AF37] font-serif">PRANA</span>
            </div>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Ведущая студия танцев и воздушной гимнастики в Краснодаре. Уютное женское пространство силы, гибкости, грации и преображения тела.
            </p>
            <div className="flex gap-3 pt-2">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#C4A484] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                title="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://t.me"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full glass-panel flex items-center justify-center text-[#C4A484] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all"
                title="Telegram канал"
              >
                <Send className="w-4 h-4 ml-0.5" />
              </a>
            </div>
          </div>

          {/* Col 2 */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#D4AF37] font-semibold">Направления</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#programs" className="hover:text-white transition-colors">Воздушная гимнастика (полотна и кольцо)</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Стрип-пластика и High Heels</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Pole Dance Sport & Exotic</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Растяжка при свечах</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Детская воздушная гимнастика (6-16 лет)</a></li>
              <li><a href="#programs" className="hover:text-white transition-colors">Постановка свадебного танца</a></li>
            </ul>
          </div>

          {/* Col 3 */}
          <div className="space-y-3">
            <h4 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold">Контакты</h4>
            <div className="space-y-2 text-xs font-light">
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>ул. Стасова 178/2, 2 этаж, Краснодар</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
                <a href="tel:+79034107870" className="hover:text-white transition-colors font-mono font-medium">+7 (903) 410-78-70</a>
              </p>
              <p className="text-white/40 pt-1">
                Пн–Вс: 09:00 – 22:00 (Ежедневно)
              </p>
            </div>
          </div>

          {/* Col 4 */}
          <div className="glass-panel-gold p-6 rounded-2xl flex flex-col justify-between border border-[#D4AF37]/30">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#D4AF37] font-bold block mb-1">
                Акция
              </span>
              <h5 className="text-lg font-serif text-white font-bold">Первый урок — 400 ₽</h5>
              <p className="text-[11px] text-white/70 mt-1">
                Попробуйте любое направление. Инвентарь включен.
              </p>
            </div>
            <a
              href="#programs"
              className="mt-4 py-2.5 bg-[#D4AF37] text-[#0A010F] text-center font-bold text-[10px] uppercase tracking-widest rounded transition-all hover:brightness-110 block"
            >
              Записаться
            </a>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-white/40 font-light">
          <div>
            © {new Date().getFullYear()} Студия танцев и воздушной гимнастики Prana Краснодар. Все права защищены.
          </div>
          <div className="flex items-center gap-1">
            <span>Сделано с</span>
            <Heart className="w-3 h-3 text-rose-500 fill-current mx-0.5" />
            <span>для женщин и детей Краснодара</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
