import { MapPin, Phone, Clock, Navigation, MessageCircle } from 'lucide-react';

export const LocationContacts = () => {
  return (
    <section id="contacts" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F] border-t border-white/5">
      {/* Blurs */}
      <div className="absolute top-1/2 left-10 w-[500px] h-[500px] bg-purple-900/20 rounded-full blur-[170px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-[#C4A484]/15 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-3 block">
            Ждём вас в гостях
          </span>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif mb-4">
            Локация и <span className="italic text-[#C4A484]">контакты</span>
          </h2>
          <p className="text-white/60 text-sm sm:text-base font-light">
            Удобное расположение в Краснодаре с бесплатной парковкой и высокими потолками.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Contact Details Card */}
          <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
            
            <div className="glass-panel p-8 rounded-3xl space-y-8 border border-white/15 shadow-2xl flex-1 flex flex-col justify-center">
              
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold mb-1">Адрес студии</h3>
                  <p className="text-lg font-serif font-bold text-white">ул. Стасова 178/2, 2 этаж</p>
                  <p className="text-xs text-white/50 mt-0.5">г. Краснодар, Краснодарский край</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold mb-1">Телефон и WhatsApp</h3>
                  <a href="tel:+79034107870" className="text-xl font-serif font-bold text-white hover:text-[#D4AF37] transition-colors block font-mono">
                    +7 (903) 410-78-70
                  </a>
                  <p className="text-xs text-white/50 mt-0.5">Отвечаем в течение 5 минут</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#D4AF37]/15 border border-[#D4AF37]/30 flex items-center justify-center text-[#D4AF37] shrink-0">
                  <Clock className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-widest text-[#C4A484] font-semibold mb-1">Время работы</h3>
                  <p className="text-base font-medium text-white">Понедельник – Воскресенье</p>
                  <p className="text-xs text-[#D4AF37] font-mono mt-0.5 font-bold">09:00 – 22:00 (Без выходных)</p>
                </div>
              </div>

            </div>

            {/* Quick Actions Bar */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://yandex.ru/maps/-/CDuW6S~V"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 glass-panel-gold hover:bg-[#D4AF37] hover:text-[#0A010F] text-[#D4AF37] rounded-2xl font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all shadow-xl"
              >
                <Navigation className="w-4 h-4" />
                <span>Маршрут</span>
              </a>
              <a
                href="https://wa.me/79034107870"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 bg-green-600/20 hover:bg-green-600 text-green-400 hover:text-white rounded-2xl font-bold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all border border-green-500/30"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </div>

          </div>

          {/* Interactive Google Map Embedding iframe */}
          <div className="lg:col-span-7 min-h-[400px] rounded-3xl overflow-hidden glass-panel border border-white/15 relative shadow-2xl flex flex-col">
            <iframe
              title="Prana Dance & Aerial Studio Krasnodar Map"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2819.86548761245!2d39.0331003!3d45.0286884!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40f04f8e6c708173%3A0xb35a0f1b1c6776b8!2z0YPQuy4g0KHRgtCw0YHQvtCy0LAsIDE3OC8yLCDQmtGA0LDRgdC90L7QtNCw0YAsINCa0YDQsNGB0L3QvtC00LDRgNGB0LrQuNC5INC60YDQsNC5LCAzNTAwNTg!5e0!3m2!1sen!2sru!4v1718000000000!5m2!1sen!2sru"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '450px', filter: 'invert(90%) hue-rotate(180deg) contrast(110%)' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full flex-1"
            />
            
            {/* Map Overlay Badge */}
            <div className="absolute top-6 left-6 glass-panel bg-[#0A010F]/90 px-5 py-3 rounded-2xl border border-[#D4AF37]/40 shadow-2xl hidden sm:flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <div>
                <span className="text-xs font-bold text-white block">Студия Prana Краснодар</span>
                <span className="text-[10px] text-[#C4A484]">ул. Стасова 178/2 · 2 этаж</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
