import { useState, useMemo } from "react";
import { references } from "../data";
import { Search, Building2, HelpCircle } from "lucide-react";

export default function References() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("ALL");

  const sectors = useMemo(() => {
    const list = new Set<string>();
    references.forEach((ref) => {
      if (ref.sector) {
        // Classify general sectors for easier filtering tabs
        if (ref.sector.includes("Turizm") || ref.sector.includes("Otel") || ref.sector.includes("Seyahat")) {
          list.add("Turizm & Konaklama");
        } else if (ref.sector.includes("Tarım") || ref.sector.includes("Gıda") || ref.sector.includes("İhracat")) {
          list.add("Tarım & Gıda");
        } else if (ref.sector.includes("Enerji") || ref.sector.includes("Akaryakıt") || ref.sector.includes("Lojistik")) {
          list.add("Enerji, Akaryakıt & Lojistik");
        } else {
          list.add("Sanayi & Perakende");
        }
      }
    });
    return ["ALL", ...Array.from(list)];
  }, []);

  const filteredReferences = useMemo(() => {
    return references.filter((ref) => {
      const nameMatch = ref.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (selectedFilter === "ALL") return nameMatch;

      // Grouping logic mapping
      let refCategory = "Sanayi & Perakende";
      if (ref.sector) {
        if (ref.sector.includes("Turizm") || ref.sector.includes("Otel") || ref.sector.includes("Seyahat")) {
          refCategory = "Turizm & Konaklama";
        } else if (ref.sector.includes("Tarım") || ref.sector.includes("Gıda") || ref.sector.includes("İhracat")) {
          refCategory = "Tarım & Gıda";
        } else if (ref.sector.includes("Enerji") || ref.sector.includes("Akaryakıt") || ref.sector.includes("Lojistik")) {
          refCategory = "Enerji, Akaryakıt & Lojistik";
        }
      }

      return nameMatch && refCategory === selectedFilter;
    });
  }, [searchQuery, selectedFilter]);

  return (
    <section id="referanslar" className="scroll-mt-16 py-16 md:py-24 bg-slate-950 border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title details */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
            <Building2 size={12} />
            Güven ve Kalite Referansları
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
            Bizi Tercih Eden Seçkin Kuruluşlar
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Antalya'da turizm, lojistik, sanayi ve tarım sektörünün önde gelen markalarına yangın güvenlik eğitimleri ve tatbikat danışmanlığı sağladık.
          </p>
        </div>

        {/* Directory Controls (Search + Filters) */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-450" size={16} />
            <input
              type="text"
              placeholder="Firma ismi ile arayın..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-850 text-white placeholder-slate-500 rounded-xl pl-10 pr-4 py-2.5 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium"
            />
          </div>

          {/* Quick tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 w-full md:w-auto">
            {sectors.map((sector) => (
              <button
                key={sector}
                onClick={() => setSelectedFilter(sector)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all select-none ${
                  selectedFilter === sector
                    ? "bg-fire text-white shadow-md shadow-red-500/15"
                    : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-white"
                }`}
              >
                {sector === "ALL" ? "Tüm Sektörler" : sector}
              </button>
            ))}
          </div>

        </div>

        {/* Companies Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredReferences.map((ref, idx) => (
            <div
              key={`${ref.name}-${idx}`}
              className="bg-slate-900/50 border border-slate-800/60 rounded-xl p-4 sm:p-5 flex flex-col justify-between hover:bg-red-500/[0.02] hover:border-red-500/25 transition-all duration-300"
            >
              <div>
                <span className="inline-block px-1.5 py-0.5 rounded-sm bg-slate-800 text-[9px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-2">
                  Antalya Referansı
                </span>
                <p className="font-display font-bold text-sm text-white tracking-tight leading-snug">
                  {ref.name}
                </p>
              </div>

              {ref.sector && (
                <p className="text-[10px] text-slate-450 mt-2 font-sans font-semibold border-t border-slate-800 pt-1.5">
                  {ref.sector}
                </p>
              )}
            </div>
          ))}

          {filteredReferences.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 text-xs sm:text-sm font-sans">
              Aramanıza uygun kayıt bulunamadı.
            </div>
          )}
        </div>

        {/* Extra Bottom Trust Call to Action */}
        <div className="mt-12 text-center bg-red-650/5 border border-red-500/10 rounded-2xl p-6 sm:p-8">
          <p className="text-xs sm:text-sm text-slate-350 font-bold font-display max-w-xl mx-auto">
            Burada yer almayan yüzlerce farklı tesis, tatil köyü ve kamu binası referanslarımızın tam listesi için teklif isteyebilir veya bizimle iletişime geçebilirsiniz.
          </p>
          <a
            href="#iletisim"
            className="inline-flex items-center gap-2 mt-4 text-xs font-bold text-red-500 hover:text-red-400 border-b border-fire pb-0.5 transition-all"
            onClick={(e) => {
              e.preventDefault();
              const element = document.getElementById("iletisim");
              if (element) {
                element.scrollIntoView({ behavior: "smooth" });
              }
            }}
          >
            Tüm Referans Kataloğunu Talep Et
          </a>
        </div>

      </div>
    </section>
  );
}
