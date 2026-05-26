import { Image, Flame, CheckSquare, Award } from "lucide-react";
import { galleryItems } from "../data";

export default function Gallery() {
  return (
    <section id="galeri" className="scroll-mt-16 py-16 md:py-24 bg-slate-900 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
            <Image size={12} />
            Eğitim Sahamızdan Kesitler
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
            Uygulamalı Eğitim Galerimiz
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Sınıf içi teorik müfredat seanslarımız, sahada alevli söndürme tüpü uygulamalarımız ve tahliye güvenliği tatbikatlarımızdan derlediğimiz gerçek görsel temsil örnekleri.
          </p>
        </div>

        {/* CSS Bento / Card Grid with captions for SEO crawler value */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {galleryItems.map((photo) => (
            <div
              key={photo.id}
              className="group bg-slate-950 border border-slate-800/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 relative"
            >
              {/* Decorative Visual Box representation */}
              <div className="h-48 sm:h-52 bg-gradient-to-br from-red-950/90 to-slate-950 relative flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                <div className="absolute inset-0 bg-radial from-red-600/20 via-slate-950/60 to-black opacity-80" />
                
                {/* Visual Accent logo overlay */}
                <div className="relative w-16 h-16 rounded-full bg-red-500/15 border border-red-500/30 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-500/25 transition-all duration-300">
                  <Flame size={28} className="animate-pulse" />
                </div>
                
                {/* Visual Category badge */}
                <span className="absolute top-4 right-4 bg-red-600/85 text-white font-extrabold text-[9px] uppercase tracking-wider py-1 px-2.5 rounded-md shadow-sm">
                  {photo.category}
                </span>

                <div className="absolute bottom-3 left-4 right-4 text-center">
                  <p className="text-[10px] uppercase font-bold text-amber-500 tracking-widest leading-none">Antalya Tatbikatı</p>
                </div>
              </div>

              {/* Informative text below */}
              <div className="p-6 space-y-2">
                <h3 className="font-display font-bold text-sm sm:text-base text-white tracking-tight leading-snug">
                  {photo.title}
                </h3>
                <p className="text-slate-450 font-sans text-xs sm:text-sm leading-relaxed font-semibold">
                  {photo.imageDesc}
                </p>

                <div className="pt-3 border-t border-slate-900 flex items-center gap-1.5 text-[10px] text-slate-450 font-bold font-display">
                  <CheckSquare size={12} className="text-emerald-500" />
                  Yasal Denetim Dosyalarında Kayıtlıdır
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
