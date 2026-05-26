import { Shield, Medal, Briefcase, GraduationCap, Users } from "lucide-react";
import { team } from "../data";

export default function Team() {
  return (
    <section id="ekibimiz" className="scroll-mt-16 py-16 md:py-24 bg-slate-950 border-t border-slate-900/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-1.5 bg-red-650/20 text-red-500 text-[10px] font-extrabold uppercase py-1 px-3 rounded-md tracking-wider font-display">
            <Users size={12} />
            Uzman Kadromuz
          </div>
          <h2 className="font-display font-black text-2xl sm:text-3xl md:text-4xl text-white tracking-tight leading-none uppercase">
            Alanında Yetkin Eğitmenlerimiz
          </h2>
          <p className="font-sans text-xs sm:text-sm text-slate-400 font-semibold max-w-2xl mx-auto leading-relaxed">
            Eğitmen kadromuz, Çalışma Bakanlığı sertifikalı mühendisler ve uzun yıllar yangın söndürme teknolojileri geliştirmiş saha profesyonellerinden oluşur.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {team.map((member, idx) => (
            <div
              key={member.name}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col items-center text-center shadow-xs hover:shadow-lg transition-all duration-300 group"
            >
              {/* Badge representing avatar letter */}
              <div className={`w-16 h-16 rounded-2xl ${member.colorClass} text-white flex items-center justify-center font-display font-extrabold text-2xl shadow-xl shadow-red-550/10 mb-5 relative group-hover:scale-105 transition-transform`}>
                <span>{member.avatarLetter}</span>
                {/* Visual crown or shield indicating seniority */}
                {idx === 0 && (
                  <span className="absolute -top-2.5 -right-2 bg-amber-500 text-white rounded-full p-1 shadow-md" title="Baş Eğitmen">
                    <Medal size={12} />
                  </span>
                )}
              </div>

              <div className="space-y-3">
                <div>
                  <h3 className="font-display font-bold text-base sm:text-lg text-white tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-red-500 font-sans text-xs font-bold uppercase tracking-wider mt-1">
                    {member.role}
                  </p>
                </div>

                <div className="border-t border-slate-800 pt-3 space-y-2 text-slate-400 font-sans text-xs leading-relaxed font-semibold">
                  {idx === 0 ? (
                    <>
                      <p className="flex items-center gap-1.5 justify-center">
                        <Shield size={12} className="text-emerald-500" />
                        A Sınıfı İSG Uzmanı Sertifikası
                      </p>
                      <p className="flex items-center gap-1.5 justify-center">
                        <Briefcase size={12} className="text-emerald-500" />
                        15+ Yıl Kurumsal Söndürme Tecrübesi
                      </p>
                    </>
                  ) : idx === 1 ? (
                    <>
                      <p className="flex items-center gap-1.5 justify-center">
                        <GraduationCap size={12} className="text-emerald-500" />
                        Üniversite Onaylı Deprem ve Yangın Eğitmeni
                      </p>
                      <p className="flex items-center gap-1.5 justify-center">
                        <Shield size={12} className="text-emerald-500" />
                        A Sınıfı Mühendislik Kariyeri
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="flex items-center gap-1.5 justify-center">
                        <Shield size={12} className="text-emerald-500" />
                        Aktif Söndürme Tüpleri ve Bakım Lisansı
                      </p>
                      <p className="flex items-center gap-1.5 justify-center">
                        <Briefcase size={12} className="text-emerald-500" />
                        Kimyasal Söndürücüler Teknik Uzmanlığı
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
