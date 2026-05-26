import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { services } from "../data";
import { ContactFormData } from "../types";
import { Phone, Mail, MapPin, Send, MessageCircle, CheckCircle, Clock } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface ContactFormProps {
  preSelectedService: string;
}

export default function ContactForm({ preSelectedService }: ContactFormProps) {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    company: "",
    service: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [dbLeads, setDbLeads] = useState<ContactFormData[]>([]);

  // Track preSelectedService when it changes via services modal
  useEffect(() => {
    if (preSelectedService) {
      setFormData((prev) => ({ ...prev, service: preSelectedService }));
    }
  }, [preSelectedService]);

  // Load existing leads from localStorage to showcase working status
  useEffect(() => {
    const saved = localStorage.getItem("tgs_yangin_leads");
    if (saved) {
      try {
        setDbLeads(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone || !formData.service) {
      setFormError("Lütfen zorunlu alanları (Ad Soyad, Telefon ve Eğitim Türü) doldurunuz.");
      return;
    }

    setFormError(null);
    setIsSubmitting(true);

    fetch("https://formspree.io/f/xeovjwbj", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
      },
      body: JSON.stringify({
        "Ad Soyad": formData.fullName,
        "Telefon": formData.phone,
        "E-posta": formData.email,
        "Kurum / Firma Adı": formData.company,
        "Hizmet Tercihi": formData.service,
        "Mesaj veya Özel İstekler": formData.message,
      }),
    })
      .then((response) => {
        if (response.ok) {
          const updatedLeads = [formData, ...dbLeads];
          setDbLeads(updatedLeads);
          localStorage.setItem("tgs_yangin_leads", JSON.stringify(updatedLeads));
          setIsSuccess(true);
        } else {
          response.json().then((data) => {
            if (data && data.errors) {
              const errMsg = data.errors.map((err: { message: string }) => err.message).join(", ");
              setFormError(`Hata: ${errMsg}`);
            } else {
              setFormError("Bir hata oluştu. Lütfen daha sonra tekrar deneyin.");
            }
          }).catch(() => {
            setFormError("Bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.");
          });
        }
      })
      .catch(() => {
        setFormError("Ağ hatası oluştu. Lütfen internet bağlantınızı kontrol edin.");
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const handleResetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      phone: "",
      company: "",
      service: "",
      message: "",
    });
    setFormError(null);
    setIsSuccess(false);
  };

  // Generate perfect prefilled WhatsApp text from form inputs
  const getWhatsAppForwardUrl = () => {
    const textStr = `🔥 *MÜŞTERİ BAŞVURU FORMU - ANTALYA YANGIN* \n\n` +
      `▪️ *Ad Soyad:* ${formData.fullName}\n` +
      `▪️ *Telefon:* ${formData.phone}\n` +
      `▪️ *E-posta:* ${formData.email || 'Girilmedi'}\n` +
      `▪️ *Firma:* ${formData.company || 'Bireysel Başvuru'}\n` +
      `▪️ *Talep Edilen Eğitim:* ${formData.service}\n` +
      `▪️ *Mesaj:* ${formData.message || 'Özel bir mesaj bırakılmadı.'}`;
    
    return `https://wa.me/905331477777?text=${encodeURIComponent(textStr)}`;
  };

  return (
    <section id="iletisim" className="scroll-mt-16 py-16 md:py-24 bg-slate-950 border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-16">
          
          {/* Left Block - Contact channels and Office Details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <span className="inline-block bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
                Anında İletişim Kanalları
              </span>
              <h2 className="font-display font-black text-2xl sm:text-3xl md:text-3.5xl text-white tracking-tight leading-none uppercase">
                Uzmanlarımızla Bağlantıya Geçin
              </h2>
              <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold leading-relaxed">
                Eğitim teklifleri, tatbikat planlaması ve fiyatlandırma hakkında bilgi almak üzere Çözüm Ortaklarımız size en geç 30 dakika içerisinde geri dönecektir.
              </p>
            </div>

            {/* Practical Quick Stats */}
            <div className="bg-slate-900 border border-slate-800/60 p-5 rounded-2xl flex items-center gap-4">
              <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center shrink-0">
                <Clock size={20} className="animate-spin-slow" />
              </div>
              <div>
                <p className="text-xs font-bold text-white font-display">Hızlı Teklif Süresi</p>
                <p className="text-[11px] text-slate-400 font-sans mt-0.5 leading-snug">Gönderilen tüm formlara en geç 1 saat içinde fiyat teklifi iletmekteyiz.</p>
              </div>
            </div>

            {/* Core Info list */}
            <div className="space-y-5">
              
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-red-500 flex items-center justify-center shrink-0 shadow-sm border border-slate-800">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest font-display">Telefon & Destek</p>
                  <a href="tel:05331477777" className="block text-base sm:text-lg font-bold text-white hover:text-red-500 mt-1">
                    0533 147 77 77
                  </a>
                  <a href="tel:08503464475" className="block text-xs text-slate-500 font-semibold mt-0.5">
                    Tesis Sabit: 0850 346 44 75
                  </a>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-red-500 flex items-center justify-center shrink-0 shadow-sm border border-slate-800">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest font-display">E-Posta Adresi</p>
                  <a href="mailto:info@antalyayanginegitimi.com" className="block text-base font-bold text-white hover:text-red-500 mt-1 font-sans">
                    info@antalyayanginegitimi.com
                  </a>
                  <p className="text-xs text-slate-500 font-semibold mt-0.5 leading-none">
                    Kurumsal teklif talepleri için doğrudan yazabilirsiniz.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-900 text-red-500 flex items-center justify-center shrink-0 shadow-sm border border-slate-800">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-widest font-display">Merkez Adres</p>
                  <p className="text-xs sm:text-sm text-slate-300 font-bold mt-1 leading-snug">
                    ÇAĞLAYAN MAH. 2093 SOK. NO:25 MURATPAŞA / ANTALYA
                  </p>
                  <p className="text-[11px] text-slate-500 font-semibold mt-1">
                    Faks: 0 850 346 44 75
                  </p>
                </div>
              </div>

            </div>
          </div>

          {/* Right Block - Interactive submit form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-900 border border-slate-800/80 rounded-3xl p-6 sm:p-10 shadow-sm relative overflow-hidden">
              
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="form-entry"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onSubmit={handleFormSubmit}
                    className="space-y-5"
                  >
                    {formError && (
                      <div className="p-3.5 bg-red-950/40 border border-red-500/30 text-red-400 text-xs rounded-xl font-bold flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-red-500 animate-ping shrink-0" />
                        {formError}
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300">
                          Adınız Soyadınız <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          name="fullName"
                          required
                          value={formData.fullName}
                          onChange={handleChange}
                          placeholder="Örn: Tevfik Gülçelik"
                          className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium"
                        />
                      </div>

                      {/* Phone input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300">
                          Telefon Numaranız <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          required
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="Örn: 0533 147 77 77"
                          className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Email input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300">
                          E-posta Adresiniz
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="Örn: info@firma.com"
                          className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium"
                        />
                      </div>

                      {/* Company input */}
                      <div className="space-y-1.5">
                        <label className="text-xs font-bold text-slate-300">
                          Kurum / Firma Adı
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company || ""}
                          onChange={handleChange}
                          placeholder="Örn: Pegasus Tour Antalya"
                          className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium"
                        />
                      </div>
                    </div>

                    {/* Service Select dropdown */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300">
                        Eğitim / Hizmet Tercihi <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="service"
                        required
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-bold"
                      >
                        <option value="">Lütfen listeden seçim yapınız...</option>
                        {services.map((srv) => (
                          <option key={srv.id} value={srv.title} className="bg-slate-950 text-white">
                            {srv.title}
                          </option>
                        ))}
                        <option value="Diğer / Bilgi Almak İstiyorum" className="bg-slate-950 text-white">Diğer / Genel Danışmanlık Bilgisi</option>
                      </select>
                    </div>

                    {/* Message input */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-bold text-slate-300">
                        Mesajınız veya Özel İstekleriniz
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Katılımcı sayısı, tatbikat mekanı veya özel sorularınızı buraya yazabilirsiniz..."
                        className="w-full bg-slate-950 border border-slate-800 text-white rounded-xl px-4 py-3 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-red-650/40 font-medium resize-none"
                      />
                    </div>

                    {/* Submit buttons block */}
                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full inline-flex items-center justify-center gap-2 bg-fire hover:bg-rose-600 disabled:bg-slate-800 border border-transparent text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-red-550/15 hover:shadow-red-550/25 transition-all uppercase tracking-wider text-xs sm:text-sm select-none cursor-pointer"
                      >
                        {isSubmitting ? (
                          <>
                            <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin inline-block mr-1.5" />
                            Kaydediliyor...
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            Başvuruyu Gönder
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                ) : (
                  <motion.div
                    key="form-success"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-6 space-y-6"
                   >
                    <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle size={36} />
                    </div>

                    <div className="space-y-2">
                       <h3 className="font-display font-black text-xl sm:text-2xl text-white uppercase">
                        Başvurunuz Kaydedildi!
                      </h3>
                      <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-md mx-auto leading-relaxed">
                        Harika! Bilgileriniz yerel veri saklama sistemimize güvenle tescillendi. Danışmanlarımız detayları hazırlamaya başladı.
                      </p>
                    </div>

                    {/* Secondary WhatsApp forward booster */}
                    <div className="bg-slate-950 border border-slate-800/60 rounded-2xl p-6 max-w-md mx-auto space-y-3">
                      <p className="text-xs text-red-500 font-bold font-display">
                        ⚡ ANINDA TEK TIKLA DESTEK!
                      </p>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed">
                        Kurumsal önceliğinizi artırmak ve doldurduğunuz bu formu **WhatsApp Destek Hattımıza** tek tıkla doğrudan göndermek ister misiniz?
                      </p>
                      
                      <a
                        href={getWhatsAppForwardUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 w-full justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-5 rounded-xl shadow-md hover:scale-[1.02] transition-all uppercase tracking-wider text-xs cursor-pointer"
                      >
                        <MessageCircle size={15} fill="currentColor" />
                        Formu WhatsApp ile Doğrudan İlet
                      </a>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={handleResetForm}
                        className="text-xs text-slate-400 hover:text-white border-b border-slate-800 pb-0.5 transition-all font-semibold cursor-pointer"
                      >
                        Yeni bir form göndermek için tıklayın
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
