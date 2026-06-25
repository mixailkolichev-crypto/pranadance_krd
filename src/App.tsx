import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Programs } from './components/Programs';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Testimonials } from './components/Testimonials';
import { Pricing } from './components/Pricing';
import { Coaches } from './components/Coaches';
import { Gallery } from './components/Gallery';
import { LocationContacts } from './components/LocationContacts';
import { Footer } from './components/Footer';
import { ScheduleModal } from './components/ScheduleModal';
import { BookingModal } from './components/BookingModal';
import { programsData } from './data/programsData';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';

export default function App() {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [selectedProgramId, setSelectedProgramId] = useState<string | undefined>(undefined);
  const [selectedProgramTitle, setSelectedProgramTitle] = useState<string | undefined>(undefined);

  const handleOpenBooking = (progId?: string) => {
    if (progId) {
      const prog = programsData.find(p => p.id === progId);
      setSelectedProgramId(progId);
      setSelectedProgramTitle(prog?.title || progId);
    } else {
      setSelectedProgramId('aerial-gymnastics');
      setSelectedProgramTitle('Воздушная гимнастика (полотна и кольцо)');
    }
    setBookingModalOpen(true);
  };

  const handleOpenSchedule = () => {
    setScheduleModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0A010F] text-white flex flex-col relative font-sans selection:bg-[#D4AF37] selection:text-[#0A010F]">
      
      {/* Sticky Navigation Bar */}
      <Navbar
        onOpenBooking={handleOpenBooking}
        onOpenSchedule={handleOpenSchedule}
      />

      {/* Main Sections Hierarchy */}
      <main className="flex-1 flex flex-col z-10 relative">
        
        {/* 1. Hero Section */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenSchedule={handleOpenSchedule}
        />

        {/* 2. About Studio */}
        <About />

        {/* 3. Programs / Classes */}
        <Programs
          onOpenBooking={handleOpenBooking}
        />

        {/* 4. Why Choose Prana */}
        <WhyChooseUs />

        {/* 5. Testimonials Carousel */}
        <Testimonials />

        {/* 6. Pricing & Memberships */}
        <Pricing
          onOpenBooking={handleOpenBooking}
        />

        {/* 7. Coaches */}
        <Coaches
          onOpenBooking={handleOpenBooking}
        />

        {/* 8. Gallery Grid */}
        <Gallery />

        {/* 9. Location & Contacts Map */}
        <LocationContacts />

        {/* 10. Final Emotional CTA Section */}
        <section className="py-28 px-4 sm:px-6 lg:px-10 relative overflow-hidden text-center bg-gradient-to-t from-[#0A010F] via-purple-950/20 to-[#0A010F] border-t border-white/5">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-[#D4AF37]/10 rounded-full blur-[190px] pointer-events-none" />

          <div className="max-w-4xl mx-auto relative z-10 space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 glass-panel-gold rounded-full mx-auto shadow-xl">
              <Sparkles className="w-4 h-4 text-[#D4AF37]" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-bold">
                Танцевальное пространство Краснодара
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif italic tracking-tight text-white leading-[1.05]">
              Начните своё <br />
              <span className="gold-gradient-text not-italic font-bold">преображение</span> сегодня
            </h2>

            <p className="text-lg sm:text-xl md:text-2xl font-serif text-[#C4A484] max-w-2xl mx-auto font-light">
              Ваше тело способно на гораздо большее, чем вы думаете. Сделайте первый шаг на паркет, раскройте пластику и обретите внутреннюю уверенность.
            </p>

            <div className="pt-4">
              <button
                onClick={() => handleOpenBooking()}
                className="px-12 py-5 bg-[#D4AF37] text-[#0A010F] font-extrabold text-sm uppercase tracking-[0.25em] rounded-md hover:brightness-110 hover:scale-103 active:scale-98 transition-all shadow-[0_0_40px_rgba(212,175,55,0.5)] inline-flex items-center gap-3 group cursor-pointer"
              >
                <span>Записаться на первое занятие (400 ₽)</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform" />
              </button>
            </div>

            <div className="flex justify-center items-center gap-2 text-xs text-white/50 pt-6">
              <Heart className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Опыт в гимнастике или шпагаты не требуются. Обучаем с нуля.</span>
            </div>
          </div>
        </section>

      </main>

      {/* Footer */}
      <Footer />

      {/* Modals */}
      <ScheduleModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        onBookItem={(title) => {
          setSelectedProgramTitle(title);
          setSelectedProgramId('aerial-gymnastics');
          setBookingModalOpen(true);
        }}
      />

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        preselectedProgramId={selectedProgramId}
        preselectedTitle={selectedProgramTitle}
      />

    </div>
  );
}
