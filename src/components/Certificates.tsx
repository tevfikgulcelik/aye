import { Award, ShieldCheck, BookmarkCheck } from "lucide-react";
import { certificates } from "../data";

export default function Certificates() {
  return (
    <section id="sertifikalar" className="scroll-mt-16 py-16 md:py-24 bg-slate-900 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title details */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
            <Award size={12} />
            Mesleki Yetkinlik Belgelerimiz
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
            Sertifikalarımız ve Yetkinlik Belgelerimiz
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Eğitmenlerimizin almaya hak kazandığı, üniversiteler ve ilgili uluslararası standart kuruluşları onaylı derecelerimiz.
          </p>
        </div>

        {/* Certificates List Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {certificates.map((cert) => (
            <div
              key={cert.id}
              className="bg-slate-950 border-t-4 border-t-red-600 border border-slate-800/65 p-6 sm:p-8 rounded-2xl shadow-xs hover:shadow-xl transition-all duration-300 relative group"
            >
              {/* Gold seal vector representative watermark */}
              <div className="absolute top-4 right-4 text-amber-500/10 group-hover:text-amber-500/20 transition-colors pointer-events-none">
                <BookmarkCheck size={48} />
              </div>

              <div className="space-y-4">
                <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                  <ShieldCheck size={20} />
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-display font-extrabold text-base sm:text-lg text-white tracking-tight leading-tight">
                    {cert.title}
                  </h3>
                  <p className="text-[10px] font-bold text-red-500 uppercase tracking-wider font-display">
                    {cert.authority}
                  </p>
                </div>

                <p className="text-slate-400 font-sans text-xs sm:text-sm leading-relaxed font-semibold">
                  {cert.description}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-900 flex items-center gap-1.5 text-[10px] text-slate-450 font-bold font-display uppercase tracking-widest leading-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                Aktif ve Denetlenebilir Lisans
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
