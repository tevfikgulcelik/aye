import { useState, useEffect } from "react";
import { menuItems } from "../data";
import { Flame, Menu, X, PhoneCall } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("anasayfa");

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Quick intersection approximation for active menu highlighting
      const sections = menuItems.map(item => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section) {
          const rect = section.getBoundingClientRect();
          const offsetTop = section.offsetTop;
          if (scrollPosition >= offsetTop) {
            setActiveTab(menuItems[i].id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setIsMobileMenuOpen(false);
    setActiveTab(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo / Brand */}
          <a
            href="#anasayfa"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#anasayfa", "anasayfa");
            }}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-xl bg-fire flex items-center justify-center text-white shadow-lg shadow-red-500/20 group-hover:bg-fire-dark transition-all duration-300 rotate-45">
              <Flame size={22} className="animate-pulse -rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-base sm:text-lg leading-none tracking-tight text-white uppercase">
                Antalya <span className="text-fire">Yangın</span>
              </span>
              <span className="font-sans text-[10px] sm:text-xs text-slate-450 font-medium tracking-wide">
                Eğitim & Danışmanlık & Güvenlik
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.id);
                }}
                className={`relative px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all select-none ${
                  activeTab === item.id
                    ? "text-fire bg-fire/10"
                    : "text-slate-300 hover:text-fire hover:bg-slate-900/50"
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-1 left-3 right-3 h-0.5 bg-fire rounded-full" />
                )}
              </a>
            ))}
          </nav>

          {/* Call to Action CTA */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:05331477777"
              className="flex items-center gap-2 text-slate-350 hover:text-fire transition-colors font-semibold text-sm mr-2"
            >
              <PhoneCall size={16} className="text-fire" />
              <span className="hidden md:inline font-bold">0533 147 77 77</span>
            </a>
            <a
              href="#iletisim"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#iletisim", "iletisim");
              }}
              className="bg-fire hover:bg-fire-dark text-white font-bold text-xs py-2.5 px-4 rounded-xl shadow-lg transition-all duration-300 hover:scale-[1.02] uppercase tracking-wider"
            >
              Kayıt Ol & Teklif Al
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-3">
            <a
              href="tel:05331477777"
              className="p-2 text-slate-300 hover:text-fire transition-colors sm:hidden"
              aria-label="Ara"
            >
              <PhoneCall size={18} className="text-fire animate-bounce" />
            </a>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-fire hover:bg-slate-800 transition-all"
              aria-label="Menüyü Aç/Kapat"
            >
              {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-slate-900 shadow-xl transition-all duration-300 h-screen overflow-y-auto">
          <div className="px-4 py-6 space-y-2 pb-32">
            <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 px-3 mb-2 font-display">
              Site Menüsü
            </p>
            {menuItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.href, item.id);
                }}
                className={`block px-4 py-3.5 rounded-xl font-bold text-base transition-all ${
                  activeTab === item.id
                    ? "bg-fire/10 text-fire border-l-4 border-fire"
                    : "text-slate-300 hover:bg-slate-900"
                }`}
              >
                {item.label}
              </a>
            ))}
            <div className="pt-6 border-t border-slate-900 mt-4 px-3 space-y-4">
              <div>
                <p className="text-xs text-slate-500">Müşteri Destek Hattı</p>
                <a
                  href="tel:05331477777"
                  className="block text-xl font-bold text-white mt-1 hover:text-fire transition-colors"
                >
                  0533 147 77 77
                </a>
              </div>
              <a
                href="#iletisim"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#iletisim", "iletisim");
                }}
                className="block text-center w-full bg-fire hover:bg-fire-dark text-white font-bold py-3.5 px-4 rounded-xl shadow-md uppercase tracking-wider"
              >
                Hızlı Teklif Formu
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
