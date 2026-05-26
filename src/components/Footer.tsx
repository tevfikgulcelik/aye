import { menuItems } from "../data";
import { Flame, MapPin, Phone, Mail, FileText, ShieldAlert } from "lucide-react";

export default function Footer() {
  const handleAnchorClick = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer id="main-footer" className="bg-slate-950/80 text-slate-300 border-t border-slate-900 backdrop-blur-sm">
      
      {/* Top Footer widget area */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Logo, branding, and legal summary */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-fire flex items-center justify-center text-white font-bold shadow-lg shadow-rose-500/10">
                <Flame size={20} className="animate-pulse" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-white text-base tracking-wider uppercase leading-none">
                  Antalya Yangın
                </span>
                <span className="font-sans text-[10px] text-slate-400 font-bold tracking-wide">
                  Eğitim & Danışmanlık & Güvenlik
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed font-sans max-w-sm">
              Antalya Yangın Eğitimi, Akdeniz Bölgesi genelinde 6331 Sayılı Savaş ve Acil Durum kurulları, temel yangın korunma kriterleri, sivil savunma tatbikatları ve yasa onaylı raporlama hizmetleri sunan öncü bir <strong>Antalya Eğitim</strong> kuruluşudur.
            </p>


          </div>

          {/* Sitemaps Quick Anchors list */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">
              Sözleşmeli Menülerimiz
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {menuItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.id);
                  }}
                  className="text-xs text-slate-400 hover:text-fire transition-colors py-1 block"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>

          {/* Location / Direct Coordinates details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="font-display font-bold text-xs uppercase tracking-wider text-white">
              Antalya Merkez Ofis
            </h4>
            <div className="space-y-3 font-sans text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin size={14} className="text-fire shrink-0 mt-0.5" />
                <span>Çağlayan Mah. 2093 Sok. No:25 Muratpaşa / Antalya</span>
              </p>
              <p className="flex items-start gap-2">
                <Phone size={14} className="text-fire shrink-0 mt-0.5" />
                <span>Tel: 0533 147 77 77 - 0850 346 44 75</span>
              </p>
              <p className="flex items-start gap-2">
                <Mail size={14} className="text-fire shrink-0 mt-0.5" />
                <span>E-posta: info@antalyayanginegitimi.com</span>
              </p>
              <p className="flex items-start gap-2">
                <FileText size={14} className="text-fire shrink-0 mt-0.5" />
                <span>Faks: 0850 346 44 75</span>
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* SEO rich text paragraph and bottom footer copyrights */}
      <div className="bg-[#090d16] border-t border-slate-900/50 py-6 text-center text-[10px] sm:text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <p className="font-sans leading-relaxed text-slate-500 max-w-5xl mx-auto text-[10px]">
            <strong>Anahtar Kelimeler:</strong> Antalya yangın eğitimi, 6331 Sayılı iş güvenliği kanunu yangın tatbikat yükümlülüğü, Antalya acil durum söndürme ekipleri eğitimi kursu, otel yangın eğitimleri, Muratpaşa yangın söndürme tüpü dolum ve tatbikat analiz raporlaması, tescilli yangın risk analiz uzmanı, A Sınıfı İSG uzmanı yangın eğitici eğitimleri Antalya.
          </p>

          <div className="border-t border-slate-900/40 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px]">
            <p className="font-display">
              © {new Date().getFullYear()} ANTALYA YANGIN EĞİTİM DANIŞMANLIK. Tüm hakları saklıdır.
            </p>
            <p className="font-display text-slate-600">
              Tasarım & SEO Tescili: Tevfik Firuzan Gülçelik
            </p>
          </div>
        </div>
      </div>

    </footer>
  );
}
