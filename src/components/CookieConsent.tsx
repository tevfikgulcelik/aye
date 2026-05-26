import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Cookie, X, Settings, ShieldCheck, Check } from "lucide-react";

interface CookieSettings {
  essential: boolean;
  analytical: boolean;
  marketing: boolean;
}

export default function CookieConsent() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState<CookieSettings>({
    essential: true, // Always true and locked
    analytical: true,
    marketing: false,
  });

  useEffect(() => {
    // Check if consent is already set
    const consent = localStorage.getItem("antalya_egitim_cookie_consent");
    if (!consent) {
      // Show banner after a short delay for smooth introduction
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAcceptAll = () => {
    const fullConsent = {
      essential: true,
      analytical: true,
      marketing: true,
    };
    localStorage.setItem(
      "antalya_egitim_cookie_consent",
      JSON.stringify({ acceptedAt: new Date().toISOString(), ...fullConsent })
    );
    setIsVisible(false);
  };

  const handleSavePreferences = () => {
    localStorage.setItem(
      "antalya_egitim_cookie_consent",
      JSON.stringify({ acceptedAt: new Date().toISOString(), ...settings })
    );
    setIsVisible(false);
  };

  const handleRejectAll = () => {
    const minimalConsent = {
      essential: true,
      analytical: false,
      marketing: false,
    };
    localStorage.setItem(
      "antalya_egitim_cookie_consent",
      JSON.stringify({ acceptedAt: new Date().toISOString(), ...minimalConsent })
    );
    setIsVisible(false);
  };

  const toggleSetting = (key: keyof CookieSettings) => {
    if (key === "essential") return; // cannot toggle essential
    setSettings((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          id="cookie-consent-banner"
          initial={{ opacity: 0, y: 50, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.95 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-6 right-6 left-6 md:left-auto md:max-w-md w-auto z-50 bg-slate-900/95 backdrop-blur-md border border-slate-800/80 rounded-2xl shadow-2xl p-5 md:p-6 text-slate-100 font-sans"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-500/10 text-red-500 rounded-xl border border-red-500/20">
                <Cookie className="h-5 w-5 animate-pulse" />
              </div>
              <h3 className="font-display font-bold text-lg text-white">
                Çerez Politikası
              </h3>
            </div>
            <button
              onClick={handleRejectAll}
              className="text-slate-400 hover:text-white transition duration-200 p-1.5 hover:bg-slate-800/50 rounded-lg"
              title="Kapat ve Reddet"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Description */}
          <p className="mt-3 text-xs md:text-sm text-slate-300 leading-relaxed">
            Antalya Eğitim olarak, web sitemizdeki deneyiminizi optimize etmek, performans analizleri yapmak ve size özel eğitim duyuruları sunabilmek için çerezler kullanıyoruz. Tercihlerinizi özelleştirebilir veya tümünü kabul edebilirsiniz.
          </p>

          {/* Expanded Preferences Section */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden mt-4 space-y-3 pt-4 border-t border-slate-800/80"
              >
                {/* Essential Cookies */}
                <div className="flex items-center justify-between gap-4 p-2.5 bg-slate-950/40 rounded-xl border border-slate-800/40">
                  <div>
                    <h4 className="text-xs font-semibold text-white flex items-center gap-1.5">
                      Zorunlu Çerezler
                      <span className="text-[10px] bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded-full font-normal">
                        Kilitli
                      </span>
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Sitenin temel fonksiyonlarının çalışması için zorunludur.
                    </p>
                  </div>
                  <div className="relative inline-flex items-center">
                    <input
                      type="checkbox"
                      checked={true}
                      disabled
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-red-600 rounded-full peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:rounded-full after:h-3 w-3 after:transition-all"></div>
                  </div>
                </div>

                {/* Analytical Cookies */}
                <div className="flex items-center justify-between gap-4 p-2.5 bg-slate-950/40 rounded-xl border border-slate-800/40">
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      Performans ve Analitik
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Ziyaretçi trafiğini ölçmek ve iyileştirmeler yapmak için veri toplar.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.analytical}
                      onChange={() => toggleSetting("analytical")}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>

                {/* Marketing Cookies */}
                <div className="flex items-center justify-between gap-4 p-2.5 bg-slate-950/40 rounded-xl border border-slate-800/40">
                  <div>
                    <h4 className="text-xs font-semibold text-white">
                      Pazarlama ve Reklam
                    </h4>
                    <p className="text-[10px] text-slate-400 mt-0.5">
                      Sosyal medya entegrasyonu ve ilgi alanlarınıza özel duyurular için kullanılır.
                    </p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={settings.marketing}
                      onChange={() => toggleSetting("marketing")}
                      className="sr-only peer"
                    />
                    <div className="w-9 h-5 bg-slate-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[4px] after:left-[4px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-3 after:w-3 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2 text-xs">
            {/* Show Settings Trigger */}
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="flex items-center gap-1.5 text-slate-400 hover:text-white transition duration-200"
            >
              {showSettings ? (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Ayarları Gizle
                </>
              ) : (
                <>
                  <Settings className="h-4 w-4 animate-spin-slow" />
                  Tercihleri Özelleştir
                </>
              )}
            </button>

            {/* Accept / Save Action Cluster */}
            <div className="flex items-center gap-2">
              {showSettings ? (
                <>
                  <button
                    onClick={handleRejectAll}
                    className="px-3 py-1.5 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-lg transition duration-200"
                  >
                    Tümünü Reddet
                  </button>
                  <button
                    onClick={handleSavePreferences}
                    className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-white font-medium rounded-lg transition duration-200 flex items-center gap-1"
                  >
                    <Check className="h-3 w-3" />
                    Kaydet
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={handleRejectAll}
                    className="px-3 py-2 text-slate-400 hover:text-white hover:bg-slate-800/40 rounded-lg transition duration-200"
                  >
                    Reddet
                  </button>
                  <button
                    onClick={handleAcceptAll}
                    className="px-4 py-2 bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-semibold rounded-xl shadow-lg shadow-red-500/10 hover:shadow-red-500/20 active:scale-95 transition-all duration-200"
                  >
                    Tümünü Kabul Et
                  </button>
                </>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
