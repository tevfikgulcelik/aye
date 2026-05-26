import { ShieldCheck, Award, GraduationCap, Users, Milestone } from "lucide-react";

export default function About() {
  const stats = [
    { id: "stat-1", icon: Award, label: "A Sınıfı Mühendislik", val: "Uzman İSG Kadrosu" },
    { id: "stat-2", icon: GraduationCap, label: "Eğitmen Yetkinliği", val: "Uzman Kadro" },
    { id: "stat-3", icon: Users, label: "Yüzlerce Şirket", val: "Mutlu Referans" },
    { id: "stat-4", icon: ShieldCheck, label: "100% Kanuni Uyum", val: "Mevzuata Eksiksiz" },
  ];

  return (
    <section id="hakkimizda" className="scroll-mt-16 py-16 md:py-24 bg-slate-950 border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Block - Stats & Visual badges */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, idx) => (
                <div
                  key={stat.id}
                  className="bg-slate-900 border border-slate-800 p-5 rounded-2xl flex flex-col items-center text-center shadow-xs hover:shadow-md transition-all group"
                >
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <stat.icon size={24} />
                  </div>
                  <p className="text-white font-display font-bold text-sm leading-tight">
                    {stat.label}
                  </p>
                  <p className="text-xs text-slate-400 mt-1 font-semibold">{stat.val}</p>
                </div>
              ))}
            </div>

            {/* Quote block */}
            <div className="mt-6 p-5 border-l-4 border-fire bg-red-600/5 rounded-r-2xl border border-slate-800">
              <p className="text-xs italic text-slate-400 font-sans leading-relaxed">
                "Yangın anındaki ilk 60 saniyelik müdahale kararlılığı, tüm tesisin kurtarılması ile kül yığını olması arasındaki yegane farktır."
              </p>
              <p className="text-xs font-bold text-slate-300 mt-2 font-display">
                — Tevfik Firuzan GÜLÇELİK, A Sınıfı İSG Baş Eğitmeni
              </p>
            </div>
          </div>

          {/* Right Block - Content & Narrative */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-1 bg-red-600/20 border border-red-500/30 text-red-400 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
                <Milestone size={11} />
                Kurumsal Kimliğimiz
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none">
                Güvenliğinizi Şansa Bırakmayın, <br className="hidden sm:inline" />
                <span className="text-fire">Antalya Yangın Eğitimi</span> ile Tanışın
              </h2>
            </div>

            <div className="prose prose-slate dark:prose-invert text-slate-400 space-y-4 text-xs sm:text-sm font-medium leading-relaxed font-sans">
              <p>
                <strong>Antalya Yangın Eğitimi</strong> olarak, Akdeniz Bölgesi genelinde kurumların ve işletmelerin her yıl alması zorunlu kılınan yangın söndürme, tahliye, acil durum planlaması og iş güvenliği süreçlerini uzmanlıkla yürütüyoruz.
              </p>
              
              <p>
                T.C. Çalışma ve Sosyal Güvenlik Bakanlığı onaylı <strong>A Sınıfı İş Güvenliği Uzmanlarımız</strong> ve üniversite akreditasyonlu <strong>1. Seviye Yangın Eğitmenlerimizin</strong> liderliğinde hazırlanan sunumlarımız teoride kalmaz; kontrollü, emniyetli ve tamamen uygulamalı tatbikatlarla desteklenir.
              </p>

              <h3 className="font-display font-semibold text-white text-base pt-2">
                Neden Antalya Eğitim?
              </h3>
              <ul className="space-y-2 list-none pl-0">
                <li className="flex items-start gap-2.5">
                  <span className="text-fire font-bold shrink-0">•</span>
                  <span><strong>Yasal Uyum:</strong> Tamamlanan eğitimler sonrasında düzenlenen katılım belgeleri ve tatbikat raporları, mevzuat standartları ve iş güvenliği denetimleri ile tam uyumludur.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-fire font-bold shrink-0">•</span>
                  <span><strong>Eğitimde Esneklik:</strong> Eğitimleri dilerseniz kendi işletmenizde donanımlı ekipmanlarımızla, dilerseniz de bizim belirlediğimiz steril eğitim salonlarında organize edebiliriz.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-fire font-bold shrink-0">•</span>
                  <span><strong>Üst Düzey Donanım:</strong> Pratik söndürme seanslarımızda her katılımcının eli yangın söndürücüye değer, çevre kirliliği yaratmayacak emniyetli gaz simülatörleri kullanılır.</span>
                </li>
              </ul>
            </div>
            
          </div>
          
        </div>
        
      </div>
    </section>
  );
}
