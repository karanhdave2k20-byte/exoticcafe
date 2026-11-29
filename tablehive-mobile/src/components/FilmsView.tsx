import React, { useState } from 'react';
import { Play, Film, Clock, X, Sparkles } from 'lucide-react';

interface ShortFilm {
  id: string;
  title: string;
  genre: string;
  duration: string;
  desc: string;
  thumbnail: string;
  videoUrl: string;
}

const FILMS: ShortFilm[] = [
  { id: '1', title: 'Satisfying Espresso ASMR', genre: 'Barista Craft', duration: '0:58', desc: 'Bottomless portafilter extraction with rich golden crema.', thumbnail: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://www.youtube.com/embed/LXb3EKWsInQ' },
  { id: '2', title: 'Baking Ultimate Fudgy Brownies', genre: 'Dessert Craft', duration: '0:45', desc: 'Warm gooey chocolate fudge brownie with ganache drizzle.', thumbnail: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://www.youtube.com/embed/Wch3gJG2IG4' },
  { id: '3', title: 'Top Hidden Coffee Spots in Kyoto', genre: 'Café Culture', duration: '0:45', desc: 'Explore historic zen coffee nooks in Japan.', thumbnail: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://www.youtube.com/embed/9BqIq-L-9O4' },
  { id: '4', title: 'Artisan Neapolitan Pizza Throw', genre: 'Culinary Master', duration: '1:00', desc: 'Watch the chef toss slow-fermented dough into 450°C wood oven.', thumbnail: 'https://images.unsplash.com/photo-1544025162-811114bd47d5?auto=format&fit=crop&w=800&q=80', videoUrl: 'https://www.youtube.com/embed/Wch3gJG2IG4' },
];

export const FilmsView: React.FC = () => {
  const [activeFilm, setActiveFilm] = useState<ShortFilm | null>(null);

  return (
    <div className="space-y-4 animate-in fade-in duration-200">
      <div>
        <h3 className="text-base font-black text-slate-900">Café Short Reels & ASMR</h3>
        <p className="text-[11px] text-slate-500">Quick aesthetic culinary clips while your order brews</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {FILMS.map((film) => (
          <div
            key={film.id}
            onClick={() => setActiveFilm(film)}
            className="group relative rounded-2xl overflow-hidden bg-slate-900 aspect-[9/12] shadow-sm cursor-pointer border border-slate-200"
          >
            <img
              src={film.thumbnail}
              alt={film.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-between p-2.5 text-white">
              <span className="self-start px-2 py-0.5 rounded-full bg-black/50 backdrop-blur-md text-[9px] font-bold border border-white/20">
                {film.genre}
              </span>

              <div className="space-y-1">
                <div className="w-8 h-8 rounded-full bg-white/30 backdrop-blur-md flex items-center justify-center mx-auto mb-1 group-hover:scale-110 transition-transform">
                  <Play className="w-4 h-4 fill-white stroke-none ml-0.5" />
                </div>
                <h4 className="font-bold text-xs leading-tight line-clamp-2">{film.title}</h4>
                <div className="flex items-center gap-1 text-[10px] text-slate-300">
                  <Clock className="w-3 h-3" />
                  <span>{film.duration}</span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Video Modal */}
      {activeFilm && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-slate-900 rounded-3xl overflow-hidden shadow-2xl border border-slate-800">
            <div className="p-3 bg-slate-800 flex items-center justify-between text-white">
              <div className="flex items-center gap-2">
                <Film className="w-4 h-4 text-brand-400" />
                <span className="font-bold text-xs truncate max-w-[240px]">{activeFilm.title}</span>
              </div>
              <button
                onClick={() => setActiveFilm(null)}
                className="p-1 rounded-full hover:bg-slate-700 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-video w-full bg-black">
              <iframe
                src={`${activeFilm.videoUrl}?autoplay=1`}
                title={activeFilm.title}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-3 text-slate-300 text-xs">
              <p className="font-medium">{activeFilm.desc}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
