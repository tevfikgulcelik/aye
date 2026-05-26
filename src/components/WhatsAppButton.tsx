import { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export default function WhatsAppButton() {
  const [showTooltip, setShowTooltip] = useState(false);
  const phoneNumber = "905331477777";
  const defaultMessage = "Merhaba, Antalya Yangın Eğitimi hakkında bilgi almak istiyorum.";
  const encodedMessage = encodeURIComponent(defaultMessage);
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  useEffect(() => {
    // Show a helpful automated greeting tooltip after 4 seconds
    const timer = setTimeout(() => {
      setShowTooltip(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div id="whatsapp-floating-widget" className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {showTooltip && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 15 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className="mb-3 mr-1 bg-slate-950 border border-slate-800 shadow-2xl rounded-2xl p-4 max-w-[280px] pointer-events-auto relative"
          >
            <button
              onClick={() => setShowTooltip(false)}
              className="absolute top-2 right-2 text-slate-400 hover:text-white transition-colors"
              aria-label="Kapat"
            >
              <X size={14} />
            </button>
            <div className="flex items-start gap-3">
              <span className="flex h-2 w-2 mt-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <div>
                <p className="text-xs font-semibold text-white font-display">
                  WhatsApp Destek Hattı
                </p>
                <p className="text-xs text-slate-400 mt-1 font-sans leading-relaxed">
                  Merhaba! Yangın eğitimi ve zorunlu tatbikatlar hakkında hızlıca bilgi almak için bize yazın.
                </p>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 mt-2 bg-emerald-500 hover:bg-emerald-600 text-white text-[11px] font-semibold py-1.5 px-3 rounded-lg transition-all shadow-md hover:shadow-lg hover:scale-[1.02]"
                >
                  <MessageCircle size={12} fill="currentColor" />
                  Hemen Sohbeti Başlat
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.a
        id="whatsapp-trigger-btn"
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto flex items-center justify-center w-14 h-14 bg-emerald-500 hover:bg-emerald-600 text-white rounded-full shadow-2xl hover:shadow-[0_8px_30px_rgb(16,185,129,0.3)] transition-all transform hover:scale-110 active:scale-95 group focus:outline-none focus:ring-4 focus:ring-emerald-300"
        aria-label="WhatsApp Destek Hattı üzerinden bize ulaşın"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="absolute inset-0 rounded-full bg-emerald-500 animate-ping opacity-25 group-hover:hidden" />
        <MessageCircle size={28} className="transition-transform group-hover:rotate-12" fill="currentColor" />
      </motion.a>
    </div>
  );
}
