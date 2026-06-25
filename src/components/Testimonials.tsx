import { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData, studioStats } from '../data/testimonialsData';

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? testimonialsData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === testimonialsData.length - 1 ? 0 : prev + 1));
  };

  const currentTestimonial = testimonialsData[currentIndex];

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]">
      {/* Glow */}
      <div className="absolute top-1/2 left-10 w-[400px] h-[400px] bg-purple-900/20 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[350px] h-[350px] bg-[#C4A484]/20 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2 block">
              Реальные истории учениц
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif">
              Отзывы <span className="italic text-[#C4A484]">и впечатления</span>
            </h2>
          </div>

          <div className="flex items-center gap-4 glass-panel px-6 py-3 rounded-full border border-white/10">
            <div className="flex text-[#D4AF37]">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="text-sm font-serif font-bold text-white">{studioStats.rating} / 5.0</span>
            <span className="text-[10px] uppercase tracking-widest text-[#C4A484]">Яндекс Карты и 2ГИС</span>
          </div>
        </div>

        {/* Main Carousel Card */}
        <div className="glass-panel p-6 sm:p-12 lg:p-16 rounded-3xl relative border border-white/15 shadow-2xl overflow-hidden max-w-5xl mx-auto bg-gradient-to-br from-white/[0.04] to-transparent">
          <Quote className="absolute top-8 right-8 w-24 h-24 text-[#D4AF37]/10 pointer-events-none rotate-180" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Avatar */}
            <div className="lg:col-span-4 flex flex-col items-center text-center">
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-full p-1.5 bg-gradient-to-tr from-[#D4AF37] to-purple-600 shadow-[0_0_30px_rgba(212,175,55,0.3)] mb-4">
                <img
                  src={currentTestimonial.avatar}
                  alt={currentTestimonial.name}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <h3 className="text-2xl font-serif font-bold text-white">{currentTestimonial.name}</h3>
              <p className="text-xs text-[#C4A484] uppercase tracking-wider mt-1">{currentTestimonial.role}</p>
              <span className="mt-2 inline-block px-3 py-1 bg-white/5 rounded-full text-[10px] text-white/60 border border-white/5">
                {currentTestimonial.program}
              </span>
            </div>

            {/* Review Text */}
            <div className="lg:col-span-8 flex flex-col justify-center lg:border-l lg:border-white/10 lg:pl-10">
              <div className="flex text-[#D4AF37] mb-6 gap-1">
                {[...Array(currentTestimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-current" />
                ))}
              </div>

              <p className="text-lg sm:text-xl md:text-2xl font-serif italic text-white/95 leading-relaxed mb-8">
                "{currentTestimonial.text}"
              </p>

              <div className="flex items-center justify-between border-t border-white/10 pt-6">
                <span className="text-xs text-white/40 font-mono">{currentTestimonial.date}</span>

                {/* Carousel Controls */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={prevSlide}
                    className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-[#0A010F] transition-all"
                    aria-label="Предыдущий отзыв"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <div className="text-xs text-[#C4A484] font-mono font-medium px-2">
                    {currentIndex + 1} / {testimonialsData.length}
                  </div>
                  <button
                    onClick={nextSlide}
                    className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white hover:bg-[#D4AF37] hover:text-[#0A010F] transition-all"
                    aria-label="Следующий отзыв"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* Thumbnail Dots */}
        <div className="flex justify-center gap-3 mt-10">
          {testimonialsData.map((_, dotIdx) => (
            <button
              key={dotIdx}
              onClick={() => setCurrentIndex(dotIdx)}
              className={`h-2 transition-all rounded-full ${
                currentIndex === dotIdx ? 'w-8 bg-[#D4AF37]' : 'w-2 bg-white/20 hover:bg-white/40'
              }`}
              aria-label={`Отзыв ${dotIdx + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
};
