import { MenuItem, ServiceItem, ReferenceItem, TeamMember, CertificateItem } from "./types";

export const menuItems: MenuItem[] = [
  { id: "anasayfa", label: "Anasayfa", href: "#anasayfa" },
  { id: "hakkimizda", label: "Hakkımızda", href: "#hakkimizda" },
  { id: "hizmetler", label: "Hizmetlerimiz", href: "#hizmetler" },
  { id: "referanslar", label: "Referanslarımız", href: "#referanslar" },
  { id: "galeri", label: "Galeri", href: "#galeri" },
  { id: "ekibimiz", label: "Ekibimiz", href: "#ekibimiz" },
  { id: "sertifikalar", label: "Sertifikalarımız", href: "#sertifikalar" },
  { id: "iletisim", label: "İletişim", href: "#iletisim" },
];

export const services: ServiceItem[] = [
  {
    id: "temel-yangin-egitimi",
    title: "Temel Yangın Eğitimi",
    description: "6331 Sayılı İş Sağlığı Ve Güvenliği Kanunu Kapsamında verilen kapsamlı teorik ve pratik söndürme eğitimi.",
    fullContent: "6331 Sayılı İş Sağlığı ve Güvenliği Kanunu ve Binaların Yangından Korunması Hakkında Yönetmelik gereğince tüm personelin katılması gereken Temel Yangın Eğitimi, acil durumlarda can ve mal kaybını önlemenin temel taşıdır. Eğitim süresince yanma kimyası, yangın sınıfları, söndürme maddeleri, taşınabilir yangın söndürme cihazlarının (YSC) kullanımı ve acil durum tahliye kuralları teorik ve pratik olarak aktarılmaktadır.",
    icon: "Flame",
  },
  {
    id: "acil-durum-ekipleri-egitimi",
    title: "Acil Durum Ekipleri Eğitimi",
    description: "İşletmelerde kurulması zorunlu olan acil durum ekiplerine özel kurtarma, söndürme ve koordinasyon eğitimi.",
    fullContent: "İş yerlerinde acil durum planı dahilinde oluşturulması yasal bir zorunluluk olan Söndürme, Kurtarma, Koruma ve İlk Yardım ekiplerine verilen özel uzmanlık eğitimidir. Ekiplerin acil durum anında soğukkanlı ve organize şekilde müdahalede bulunması, acil kaçış yollarını yönetmesi ve itfaiye gelene kadar olaya ilk müdahale aşamalarını yönetebilmesi amaçlanır.",
    icon: "ShieldAlert",
  },
  {
    id: "yangin-sondurme-ekibi-egitimi",
    title: "Yangın Söndürme Ekibi Eğitimi",
    description: "Söndürme cihazları ve donanımlarını en detaylı seviyede kullanmayı amaçlayan pratik söndürme mühendisliği eğitimi.",
    fullContent: "Bina yangın söndürme ekibi üyelerine yönelik bu özel programda, işletmedeki aktif yangın tesisatlarının (hortumlar, nozullar, vanalar) ve otomatik söndürme sistemlerinin işleyişi öğretilir. Katılımcılar yangın söndürme cihazlarının (CO2, Kuru Kimyevi Toz, Köpük) farklı sınıflardaki yangınlara karşı pratik kullanım yöntemlerini kontrollü yangın istasyonlarında uygulayarak deneyimler.",
    icon: "ShieldCheck",
  },
  {
    id: "yangini-ilk-goren-kisi-egitimi",
    title: "Yangını İlk Gören Kişi Eğitimi",
    description: "Yangının başlangıç anında ilk 60 saniyedeki kritik müdahale adımları ve panik anı tahliye yönetimi eğitimi.",
    fullContent: "Bir yangının yıkıcı hale gelip gelmemesi, ilk saniyelerdeki soğukkanlı eylemlere bağlıdır. Bu eğitim, yangın başlangıcını fark eden kişinin ilk panik anını nasıl yöneteceğini, alarm sistemlerini nasıl devreye alacağını, durumu tesis yöneticilerine ve 112 Acil İhbar hattına nasıl bildireceğini ve ilk müdahale sınırlarını belirler.",
    icon: "UserCheck",
  },
  {
    id: "acil-durum-tatbikatlari",
    title: "Acil Durum Tatbikatları",
    description: "İşletmenizde senaryolu yangın ve tahliye tatbikatlarının organize edilmesi, uygulanması ve raporlanması.",
    fullContent: "Yasal olarak yılda en az bir kez yapılması zorunlu olan acil durum tatbikatlarını baştan sona planlıyor ve yönetiyoruz. Gerçekçi bir yangın senaryosu hazırlayarak sirenin çalmasından toplanma alanındaki sayımlara kadar tüm aşamaları denetliyor, saha performansını analiz ediyor, video ve fotoğraf kayıtları ile desteklediğimiz tatbikat raporunu hazırlıyoruz.",
    icon: "Activity",
  },
  {
    id: "yangin-risk-analizi-ve-danismanligi",
    title: "Yangın Risk Analizi ve Danışmanlığı",
    description: "Binanızın Binaların Yangından Korunması Hakkında Yönetmeliğe uygunluğunu belirleyen detaylı risk raporu.",
    fullContent: "İşletmenizin fiziksel yapısını, kaçış yollarını, yangın merdivenlerini, yönlendirme levhalarını, acil aydınlatmaları ve söndürme tesisatlarını 'Binaların Yangından Korunması Hakkında Yönetmelik' kriterlerine göre inceliyoruz. Mevcut eksikleri belirleyerek fotoğraflı, çözüm önerileri içeren ve yasal teftişlere uygun tescilli Yangın Risk Analiz raporu düzenliyoruz.",
    icon: "FileText",
  },
];

export const references: ReferenceItem[] = [
  { name: "PEGAS TOUR", sector: "Turizm & Seyahat" },
  { name: "ALTİNTAR TARIM", sector: "Tarım & Gübre Üretim" },
  { name: "NİKE ANTALYA", sector: "Perakende Giyim" },
  { name: "ALTİS HOTEL", sector: "Otelcilik & Turizm" },
  { name: "DECATHLON ALTINOVA", sector: "Spor Ekipmanları Perakende" },
  { name: "BP TAŞKIRAN", sector: "Enerji & Akaryakıt" },
  { name: "GÖKÇAYIR ELEKTRİK", sector: "Elektrik Taahhüt" },
  { name: "ORBİT GÖZ MERKEZİ", sector: "Sağlık & Medikal" },
  { name: "BERİNG NAVAL YATÇILIK", sector: "Lüks Yat Üretimi" },
  { name: "CMM YATÇILIK", sector: "Denizcilik & Yat Sektörü" },
  { name: "SHELL ALTINOVA", sector: "Enerji & Akaryakıt" },
  { name: "BARSAN LOJİSTİK", sector: "Uluslararası Lojistik" },
  { name: "HORTİGREX", sector: "Tarımsal İhracat" },
  { name: "ALARKO ANTALYA", sector: "Isıtma, Soğutma & Sanayi" },
  { name: "FKM MOBİLYA", sector: "Tasarım & Mobilya Üretim" },
  { name: "MAPFRE SİGORTA", sector: "Finans & Sigortacılık" },
  { name: "OPET - MUSTAFA ALTUNBAŞ", sector: "Enerji & Akaryakıt" },
  { name: "HUAWEİ ANTALYA", sector: "Bilişim & Altyapı" },
  { name: "AKİŞ MAKİNA", sector: "Makina İmalat Sanayi" },
  { name: "CAGSES GIDA", sector: "Toptan Gıda Dağıtım" },
  { name: "EUROMARİNE YATÇILIK", sector: "Marin & Denizcilik Sanayi" },
];

export const team: TeamMember[] = [
  {
    name: "TEVFİK FİRUZAN GÜLÇELİK",
    role: "A Sınıfı İSG Uzmanı - Yangın Eğitmeni (Yazar / Baş Eğitmen)",
    avatarLetter: "T",
    colorClass: "bg-red-600",
  },
  {
    name: "MURAT GELMEZ",
    role: "A Sınıfı İSG Uzmanı - Yangın Eğitmeni",
    avatarLetter: "M",
    colorClass: "bg-orange-600",
  },
  {
    name: "ALİ DOĞAN",
    role: "Yangın Cihazları ve Sistemleri Uzmanı",
    avatarLetter: "A",
    colorClass: "bg-brand-deep",
  },
];

export const certificates: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Yangın Eğitmeni Sertifikası",
    description: "Eğitmenlerimizin tamamı üniversitelerden ve yetkili eğitim kuruluşlarından sertifikalı, 1. Seviye Yangın Eğitmeni unvanına sahiptir.",
    authority: "T.C. Üniversiteleri ve Eğitim Kuruluşları",
  },
  {
    id: "cert-2",
    title: "A Sınıfı İş Güvenliği Uzmanı Sertifikası",
    description: "Eğitmenlerimiz T.C. Çalışma ve Sosyal Güvenlik Bakanlığı tarafından yetkilendirilmiş, uzun yıllar saha deneyimi olan mühendis A Sınıfı İSG Uzmanlarıdır.",
    authority: "T.C. Çalışma ve Sosyal Güvenlik Bakanlığı",
  },
  {
    id: "cert-3",
    title: "ISO 45001:2018 Baş Denetçi Sertifikası",
    description: "Eğitmenlerimiz, uluslararası standartlarda İş Sağlığı ve Güvenliği Yönetim Sistemlerini denetleme yetkisine sahip uluslararası tescilli Baş Denetçilerdir.",
    authority: "Uluslararası Standartlar Teşkilatı (ISO)",
  },
];

export const galleryItems = [
  {
    id: 1,
    title: "Uygulamalı Yangın Söndürme Tatbikatı",
    category: "Pratik Eğitim",
    imageDesc: "Eğitmenlerimiz eşliğinde kontrollü yangın söndürme tüpü simülasyonu.",
    iconName: "FlameKind"
  },
  {
    id: 2,
    title: "Sınıf İçi Teorik Eğitim Sunumu",
    category: "Teorik Eğitim",
    imageDesc: "6331 Sayılı Kanun ve mevzuat bilgilendirme slayt sunumları.",
    iconName: "MonitorGrid"
  },
  {
    id: 3,
    title: "Acil Tahliye ve Kurtarma Tatbikatı",
    category: "Tatbikat",
    imageDesc: "Bina tahliyesi ve toplanma alanında güvenli sayım uygulaması.",
    iconName: "ShieldRun"
  },
  {
    id: 4,
    title: "Yangın Dolapları ve Tesisat Denetimi",
    category: "Danışmanlık",
    imageDesc: "İşletmelerdeki yangın dolaplarımızın basınç ve vana kontrolleri.",
    iconName: "HammerCheck"
  },
  {
    id: 5,
    title: "Köpük ve Kimyasal Müdahale Çalışması",
    category: "Pratik Eğitim",
    imageDesc: "Farklı endüstriyel yangın tiplerine göre köpüklü söndürücü seçimi.",
    iconName: "BubbleSplash"
  },
  {
    id: 6,
    title: "Sertifikalı Katılımcılarımızla Kapanış",
    category: "Sertifikalandırma",
    imageDesc: "Eğitimlerini başarıyla tamamlayan firma ekiplerinin sertifika mutluluğu.",
    iconName: "AwardCheck"
  }
];
