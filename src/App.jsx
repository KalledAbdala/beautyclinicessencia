import { useRef } from "react";
import clinic from "./data/client.js";
import Hero from "./components/Hero.jsx";
import TreatmentGallery from "./components/TreatmentGallery.jsx";
import ExperienceSection from "./components/ExperienceSection.jsx";
import TeamSection from "./components/TeamSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import useClinicMotion from "./hooks/useClinicMotion.js";
import "./styles/global.css";

function Brand({ footer = false }) {
  return (
    <a className={`brand ${footer ? "brand-footer" : ""}`} href="#inicio" aria-label={`${clinic.name}, início`}>
      <span className="brand-mark" aria-hidden="true">e</span>
      <span className="brand-type"><strong>essência</strong><small>BEAUTY CLINIC</small></span>
    </a>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav aria-label="Menu principal">
        <a href="#servicos">Serviços</a>
        <a href="#experiencia">A Essência</a>
        <a href="#equipe">Equipe</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="header-cta" href={clinic.whatsapp("Olá! Gostaria de agendar um atendimento na Essência Beauty Clinic.")} target="_blank" rel="noreferrer">
        Agendar horário <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <Brand footer />
        <p>{clinic.descriptor}</p>
        <a href={clinic.instagram} target="_blank" rel="noreferrer">@beautyclinicessencia ↗</a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {clinic.name}</span>
        <span>Uma apresentação inicial · conteúdo e imagens sujeitos à aprovação da clínica.</span>
      </div>
    </footer>
  );
}

export default function App() {
  const page = useRef(null);
  useClinicMotion(page);
  return (
    <div ref={page} className="site-shell">
      <Header />
      <main>
        <Hero />
        <TreatmentGallery treatments={clinic.services} />
        <ExperienceSection />
        <TeamSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
