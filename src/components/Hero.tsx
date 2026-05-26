import { MouseEvent } from "react";
import { ShieldCheck, Phone, CheckCircle, Flame, CalendarRange } from "lucide-react";

export default function Hero() {
  const handleScrollToContact = (e: MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("iletisim");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="anasayfa"
      className="relative pt-24 pb-16 md:pt-36 md:pb-24 overflow-hidden bg-radial from-slate-900 via-slate-950 to-black text-white"
    >
      {/* Background Decorative Lighting Overlay */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-rose-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[400px] h-[400px] bg-amber-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Abstract Grid Map Backdrop */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Text / Description */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-red-600/20 border border-red-500/30 text-red-400 font-bold text-[10px] sm:text-xs py-1.5 px-3.5 rounded-md uppercase tracking-widest">
              <ShieldCheck size={14} className="text-red-500 shrink-0" />
              6331 Sayılı Kanun & Eğitim Danışmanlığı
            </div>

            <h1 className="font-serif font-medium italic text-4xl sm:text-5xl md:text-6xl lg:text-[56px] xl:text-[68px] leading-[1.1] tracking-tight text-white">
              Geleceğinizi <br />{" "}
              <span className="text-red-600 not-italic font-sans font-black uppercase tracking-tight">
                GÜVENCEYE
              </span>{" "}
              Alın
            </h1>

            <p className="text-slate-400 font-sans text-sm sm:text-base leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
              Sertifikalı mühendislerimiz ve 1. seviye yangın eğitmenlerimizle Antalya ve çevresinde yasal zorunluluklar kapsamındaki **Temel Yangın Eğitimi**, **Acil Durum Söndürme Ekipleri Planlaması** ve uygulamalı **tahliye tatbikatlarını** profesyonelce yönetiyoruz.
            </p>

            {/* Quick trust bullet points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 max-w-lg mx-auto lg:mx-0 pt-2 text-slate-300">
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                <span>MEB/Üniversite Eğitmenleri</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                <span>Mevzuata Uygun Tatbikat Raporu</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                <span>Uygulamalı Güvenli Söndürme</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold">
                <CheckCircle size={16} className="text-emerald-400 shrink-0" />
                <span>Saha Yangın Risk Analizi</span>
              </div>
            </div>

            {/* CTA action buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              <a
                href="#iletisim"
                onClick={handleScrollToContact}
                className="w-full sm:w-auto text-center bg-fire hover:bg-red-700 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-red-650/20 hover:shadow-red-650/30 transition-all uppercase tracking-wider text-xs md:text-sm tracking-wide hover:scale-102 duration-300"
              >
                Hemen Randevu Al / Teklif İste
              </a>
              <a
                href="https://wa.me/905331477777?text=Merhaba%2C%20yangın%20eğitimi%20için%20fiyat%20teklifi%20almak%20istiyorum."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-neutral-900 hover:bg-neutral-800 text-white border border-neutral-850 hover:border-slate-800 font-bold py-4 px-8 rounded-xl transition-all uppercase tracking-wider text-xs md:text-sm duration-300"
              >
                <Phone size={16} className="text-emerald-400 animate-pulse" />
                <span>WhatsApp İletişim</span>
              </a>
            </div>
          </div>

          {/* Hero Quick Highlight Card (Bento look) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative mx-auto max-w-[380px] sm:max-w-[420px] rounded-2xl bg-gradient-to-b from-slate-900 to-slate-950 border border-slate-800/80 shadow-2xl p-6 md:p-8 overflow-hidden">
              {/* Flame graphics watermark */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10 blur-xl text-red-600 pointer-events-none">
                <Flame size={200} fill="currentColor" />
              </div>

              <div className="relative space-y-5">
                <div className="flex items-center justify-between">
                  <span className="text-slate-400 text-xs font-semibold tracking-wider uppercase font-display">Antalya Eğitim Hizmetleri</span>
                  <span className="flex h-2.5 w-2.5 rounded-full bg-red-500 animate-pulse" />
                </div>

                <div className="space-y-2">
                  <p className="text-2xl font-bold font-display text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-300">
                    Neden Yangın Eğitimi Almalısınız?
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed font-sans">
                    Türkiye genelinde İSG denetimlerinde, yangın eğitimi ve yıllık acil durum tatbikat raporu bulunmayan işletmelere ağır idari para cezaları uygulanmaktadır. Biz sizler için tüm süreci üstleniyoruz.
                  </p>
                </div>

                {/* Highlights list */}
                <div className="space-y-3.5 pt-2 border-t border-slate-800">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center shrink-0">
                      <Flame size={16} className="text-red-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100">Yasal Zorunluluk</p>
                      <p className="text-[10px] text-slate-400">Çalışan sayısına göre her yıl zorunlu tatbikat kaydı.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 flex items-center justify-center shrink-0">
                      <ShieldCheck size={16} className="text-orange-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100">Sigorta Koşulları</p>
                      <p className="text-[10px] text-slate-400">Yangın sigortası hasar süreçlerinde teknik durum tespiti.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center shrink-0">
                      <CalendarRange size={16} className="text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-100">Yerinde Uygulamalı</p>
                      <p className="text-[10px] text-slate-400">Gerekli söndürme tüpü simülasyonlarıyla yerinde eğitim.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <p className="text-[10px] text-slate-500">
                    A Sınıfı İSG Uzmanlarımızla Antalya'nın her bölgesine hizmet vermekteyiz.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
