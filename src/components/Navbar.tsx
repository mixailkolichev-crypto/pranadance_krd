import { useState } from 'react';
import { Menu, X, Phone, MessageCircle } from 'lucide-react';

interface NavbarProps {
  onOpenBooking: (programId?: string) => void;
  onOpenSchedule: () => void;
}

export const Navbar = ({ onOpenBooking, onOpenSchedule }: NavbarProps) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'О студии', href: '#about' },
    { name: 'Направления', href: '#programs' },
    { name: 'Тренеры', href: '#coaches' },
    { name: 'Цены', href: '#pricing' },
    { name: 'Отзывы', href: '#testimonials' },
    { name: 'Контакты', href: '#contacts' }
  ];

  return (
    <nav className="sticky top-0 h-[80px] w-full flex items-center justify-between px-4 sm:px-6 lg:px-10 border-b border-white/10 backdrop-blur-md bg-[#0A010F]/85 z-50 transition-all">
      {/* Brand Logo */}
      <a href="#" className="flex items-center gap-3 group">
        <div className="w-9 h-9 rounded-full border-2 border-[#D4AF37] flex items-center justify-center group-hover:bg-[#D4AF37]/10 transition-colors shadow-[0_0_15px_rgba(212,175,55,0.2)]">
          <span className="text-[#D4AF37] font-serif font-bold text-sm">P</span>
        </div>
        <div className="flex flex-col">
          <span className="text-xl sm:text-2xl font-light tracking-[0.3em] text-[#D4AF37] font-serif leading-none">PRANA</span>
          <span className="text-[8px] uppercase tracking-[0.25em] text-[#C4A484] font-medium">Танцы и воздух</span>
        </div>
      </a>

      {/* Desktop Links */}
      <div className="hidden lg:flex items-center gap-8 text-xs uppercase tracking-[0.18em] font-medium text-white/70">
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            className="hover:text-[#D4AF37] transition-colors py-1 relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all"
          >
            {link.name}
          </a>
        ))}
        <button
          onClick={onOpenSchedule}
          className="text-[#C4A484] hover:text-[#D4AF37] transition-colors underline decoration-[#C4A484]/40 underline-offset-4"
        >
          Расписание
        </button>
      </div>

      {/* Right Actions */}
      <div className="hidden sm:flex items-center gap-4">
        <a
          href="tel:+79034107870"
          className="hidden md:flex items-center gap-1.5 text-xs text-[#C4A484] hover:text-white transition-colors font-mono"
        >
          <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span>+7 (903) 410-78-70</span>
        </a>

        <a
          href="https://wa.me/79034107870?text=Здравствуйте!%20Хочу%20записаться%20на%20пробное%20занятие%20в%20Prana."
          target="_blank"
          rel="noopener noreferrer"
          className="px-4 py-2 bg-green-600/20 border border-green-500/50 rounded-full text-[10px] uppercase tracking-widest font-bold hover:bg-green-600/30 text-green-400 flex items-center gap-1.5 transition-all shadow-[0_0_12px_rgba(34,197,94,0.15)]"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>WhatsApp</span>
        </a>

        <button
          onClick={() => onOpenBooking()}
          className="px-5 py-2.5 bg-[#D4AF37] text-[#0A010F] font-bold text-[10px] uppercase tracking-widest rounded-sm hover:brightness-110 active:scale-95 transition-all shadow-[0_0_20px_rgba(212,175,55,0.3)]"
        >
          Пробное — 400 ₽
        </button>
      </div>

      {/* Mobile menu toggle */}
      <div className="flex items-center gap-3 lg:hidden">
        <button
          onClick={() => onOpenBooking()}
          className="sm:hidden px-3 py-1.5 bg-[#D4AF37] text-[#0A010F] font-bold text-[10px] uppercase tracking-wider rounded-sm"
        >
          Запись
        </button>
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 text-white/80 hover:text-[#D4AF37] focus:outline-none"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6 text-[#D4AF37]" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="absolute top-[80px] left-0 w-full bg-[#0A010F]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-8 flex flex-col gap-6 lg:hidden shadow-2xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4 text-sm uppercase tracking-widest font-medium text-white/80 border-b border-white/10 pb-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="hover:text-[#D4AF37] py-1.5 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <button
              onClick={() => { setMobileMenuOpen(false); onOpenSchedule(); }}
              className="text-left text-[#C4A484] hover:text-[#D4AF37] py-1.5 transition-colors font-bold"
            >
              Смотреть расписание
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href="tel:+79034107870"
              className="flex items-center gap-2 text-sm text-[#C4A484] font-mono"
            >
              <Phone className="w-4 h-4 text-[#D4AF37]" />
              <span>+7 (903) 410-78-70</span>
            </a>
            <p className="text-xs text-white/40">ул. Стасова 178/2, 2 этаж, Краснодар</p>

            <div className="flex gap-3 pt-2">
              <a
                href="https://wa.me/79034107870"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-3 bg-green-600/20 border border-green-500/50 rounded-full text-center text-xs uppercase tracking-widest font-bold text-green-400"
              >
                WhatsApp
              </a>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenBooking(); }}
                className="flex-1 py-3 bg-[#D4AF37] text-[#0A010F] text-center text-xs uppercase tracking-widest font-bold rounded-sm shadow-[0_0_15px_rgba(212,175,55,0.3)]"
              >
                Записаться за 400 ₽
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
