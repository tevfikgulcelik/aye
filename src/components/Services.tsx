import { useState, ComponentType } from "react";
import { services } from "../data";
import { ServiceItem } from "../types";
import { Flame, ShieldAlert, ShieldCheck, UserCheck, Activity, FileText, X, ArrowRight, MessageSquareCode } from "lucide-react";

// Safe registry mapping of string keys to Lucide icons
const iconMap: Record<string, ComponentType<any>> = {
  Flame: Flame,
  ShieldAlert: ShieldAlert,
  ShieldCheck: ShieldCheck,
  UserCheck: UserCheck,
  Activity: Activity,
  FileText: FileText,
};

interface ServicesProps {
  onSelectServiceForQuote: (serviceTitle: string) => void;
}

export default function Services({ onSelectServiceForQuote }: ServicesProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  const handleOpenDetail = (service: ServiceItem) => {
    setSelectedService(service);
  };

  const handleCloseDetail = () => {
    setSelectedService(null);
  };

  const handleQuoteClick = (serviceTitle: string) => {
    onSelectServiceForQuote(serviceTitle);
    setSelectedService(null);
    const element = document.getElementById("iletisim");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hizmetler" className="scroll-mt-16 py-16 md:py-24 bg-slate-900 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header content */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
            <Flame size={12} className="animate-pulse" />
            Yasal Hizmet Başlıklarımız
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
            Yangın Güvenliği Eğitim ve Denetim Hizmetlerimiz
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Antalya genelindeki oteller, fabrikalar, şantiyeler, hastaneler ve ofisler için 6331 Sayılı Kanuna bütünüyle uygun olarak tanzim edilen kurumsal çözümlerimiz.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Flame;
            return (
              <div
                key={service.id}
                className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 sm:p-8 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center group-hover:bg-fire group-hover:text-white transition-all duration-300">
                    <IconComponent size={24} />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-lg text-white tracking-tight leading-snug">
                      {service.title}
                    </h3>
                    <p className="text-slate-400 font-sans text-xs sm:text-sm mt-2 leading-relaxed font-semibold">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-900/40 flex items-center justify-between">
                  <button
                    onClick={() => handleOpenDetail(service)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-red-500 hover:text-red-450 transition-colors"
                  >
                    Detayları Görüntüle
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                  </button>
                  <button
                    onClick={() => handleQuoteClick(service.title)}
                    className="text-[10px] uppercase tracking-wider font-extrabold text-slate-500 hover:text-red-500 transition-colors"
                  >
                    Hemen Başvur
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Detailed Modal Popup for SEO and engagement */}
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xs">
            <div className="bg-slate-950 border border-slate-800 w-full max-w-2xl rounded-2xl shadow-2xl relative overflow-hidden transition-all duration-300">
              
              {/* Modal Top Header banner */}
              <div className="bg-gradient-to-r from-red-600 to-red-900 h-2 w-full" />
              
              <button
                onClick={handleCloseDetail}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors"
                aria-label="Kapat"
              >
                <X size={18} />
              </button>

              <div className="p-6 sm:p-10 space-y-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-red-950/40 text-red-500 flex items-center justify-center shrink-0">
                    {(() => {
                      const IconComp = iconMap[selectedService.icon] || Flame;
                      return <IconComp size={20} />;
                    })()}
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest font-display">Antalya Eğitim Hizmetleri</span>
                    <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white leading-none">
                      {selectedService.title}
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 font-sans text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                  <p className="text-white font-bold italic border-l-2 border-red-650 pl-3">
                    {selectedService.description}
                  </p>
                  <p>{selectedService.fullContent}</p>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex gap-2.5">
                    <MessageSquareCode size={18} className="text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-bold text-white font-display">6331 İSG Kanununa Tam Uyum Desteği</p>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-snug">Bu eğitimin sonunda katılım belgesi ve tatbikat raporu teslim edilir.</p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleQuoteClick(selectedService.title)}
                    className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2 px-4 rounded-lg shadow-sm hover:shadow-md transition-all shrink-0 uppercase tracking-wider font-display"
                  >
                    Teklif Al & Kaydol
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
