import { useState } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import References from "./components/References";
import Gallery from "./components/Gallery";
import Team from "./components/Team";
import Certificates from "./components/Certificates";
import ContactForm from "./components/ContactForm";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import CookieConsent from "./components/CookieConsent";

export default function App() {
  const [selectedServiceToRequest, setSelectedServiceToRequest] = useState<string>("");

  const handleSelectServiceForQuote = (serviceTitle: string) => {
    setSelectedServiceToRequest(serviceTitle);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans antialiased text-slate-200 bg-slate-950 selection:bg-red-600 selection:text-white">
      {/* 1. Sticky Navigation Header */}
      <Header />

      {/* 2. Main Page Sections in sequence */}
      <main className="flex-grow">
        
        {/* Banner Slider Hero area */}
        <Hero />

        {/* Corporate narrative Hakkımızda */}
        <About />

        {/* Dynamic Solutions Hizmetlerimiz Grid */}
        <Services onSelectServiceForQuote={handleSelectServiceForQuote} />

        {/* Company reference badge sheet */}
        <References />

        {/* Visual representation gallery */}
        <Gallery />

        {/* Professional Instructors and partners list */}
        <Team />

        {/* Official certifications block */}
        <Certificates />

        {/* High conversion quotation dispatch panel */}
        <ContactForm preSelectedService={selectedServiceToRequest} />

      </main>

      {/* 3. Footer coordinates and SEO notes */}
      <Footer />

      {/* 4. Support channels Floating Button Widget */}
      <WhatsAppButton />

      {/* 5. Professional Cookie Consent Banner */}
      <CookieConsent />
    </div>
  );
}
