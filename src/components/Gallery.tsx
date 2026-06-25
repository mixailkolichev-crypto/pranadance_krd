import { useState } from 'react';
import { Camera, ZoomIn } from 'lucide-react';
import { galleryImages } from '../data/scheduleData';

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<{ caption: string; url: string; category: string } | null>(null);
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'Все фото' },
    { id: 'Воздух', label: 'Воздушная гимнастика' },
    { id: 'Танцы', label: 'Танцы и пластика' },
    { id: 'Атмосфера', label: 'Атмосфера зала' },
    { id: 'Дети', label: 'Детские группы' }
  ];

  const filteredItems = activeTab === 'all'
    ? galleryImages
    : galleryImages.filter(g => g.category === activeTab);

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-10 relative overflow-hidden bg-[#0A010F]">
      {/* blurs */}
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[600px] bg-purple-900/15 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-[#D4AF37] font-semibold mb-2 block">
              Атмосфера и вдохновение
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-serif">
              Галерея <span className="italic text-[#C4A484]">студии</span>
            </h2>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-1.5 glass-panel p-1.5 rounded-xl border border-white/10">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-[#D4AF37] text-[#0A010F] font-bold shadow-md'
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry / Grid Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden glass-panel border border-white/10 cursor-pointer shadow-lg transition-transform hover:-translate-y-1"
            >
              <img
                src={item.url}
                alt={item.caption}
                className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 brightness-85 contrast-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#C4A484] font-medium block">
                      {item.category}
                    </span>
                    <h4 className="text-base font-serif font-bold text-white mt-1">
                      {item.caption}
                    </h4>
                  </div>
                  <div className="w-9 h-9 rounded-full bg-[#D4AF37] text-[#0A010F] flex items-center justify-center shrink-0 shadow-lg">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="mt-12 text-center">
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3.5 glass-panel hover:border-[#D4AF37]/50 rounded-full text-xs uppercase tracking-widest font-semibold text-white transition-all shadow-xl group"
          >
            <Camera className="w-4 h-4 text-[#D4AF37] group-hover:rotate-12 transition-transform" />
            <span>Подписывайтесь на наш Instagram с эстетичными видео каждый день</span>
          </a>
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div className="relative max-w-4xl w-full max-h-[85vh] rounded-3xl overflow-hidden glass-panel border border-white/20 p-2 shadow-2xl flex flex-col items-center">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/80 text-white hover:bg-[#D4AF37] hover:text-black flex items-center justify-center transition-colors z-10 text-lg font-bold"
            >
              ✕
            </button>
            <img
              src={selectedImage.url}
              alt={selectedImage.caption}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
              onClick={(e) => e.stopPropagation()}
            />
            <div className="py-4 text-center">
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#D4AF37]">{selectedImage.caption}</h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
