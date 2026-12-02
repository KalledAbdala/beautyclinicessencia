import { useLayoutEffect, useRef, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import clinic from "../data/client.js";
import "../styles/treatment-gallery.css";

export default function TreatmentGallery({ treatments }) {
  const section = useRef(null);
  const trigger = useRef(null);
  const [active, setActive] = useState(0);
  const last = treatments.length - 1;

  useLayoutEffect(() => {
    const element = section.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    function setup() {
      trigger.current?.kill();
      trigger.current = null;
      if (reducedMotion.matches || last < 1) return;
      trigger.current = ScrollTrigger.create({
        trigger: element,
        start: () => "top " + getComputedStyle(element.firstElementChild).top,
        end: () => "+=" + (element.offsetHeight - element.firstElementChild.offsetHeight),
        onUpdate({ progress }) {
          element.style.setProperty("--travel", progress);
          setActive(Math.round(progress * last));
        },
      });
    }
    setup();
    reducedMotion.addEventListener("change", setup);
    return () => {
      trigger.current?.kill();
      reducedMotion.removeEventListener("change", setup);
    };
  }, [last]);

  function goTo(index) {
    const scroll = trigger.current;
    if (!scroll || index < 0 || index > last) return;
    window.scrollTo({
      top: scroll.start + (scroll.end - scroll.start) * index / last,
      behavior: "smooth",
    });
  }

  return (
    <section id="servicos" ref={section} className="care-section" style={{ "--steps": last }} aria-labelledby="care-title">
      <div className="care-screen">
        <div className="gallery-heading">
          <div><small>O que fazemos</small><h2 id="care-title">Um cuidado para cada essência.</h2></div>
          <div className="gallery-controls">
            <span>0{active + 1} / 0{treatments.length}</span>
            <button aria-label="Serviço anterior" disabled={active === 0} onClick={() => goTo(active - 1)}>←</button>
            <button aria-label="Próximo serviço" disabled={active === last} onClick={() => goTo(active + 1)}>→</button>
          </div>
        </div>
        <div className="care-track">
          {treatments.map((service, index) => (
            <article className="service-slide" key={service.title} style={{ "--slide-index": index }}>
              <img src={service.photo} alt="" loading="lazy" />
              <div className="slide-shade" />
              <div className="service-copy">
                <small>{service.category}</small>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <span className="service-professional">{service.professional}</span>
                <div className="service-tags">{service.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                <a className="button button-light" href={clinic.whatsapp(service.message)} target="_blank" rel="noreferrer">
                  Consultar pelo WhatsApp <span aria-hidden="true">↗</span>
                </a>
                <a className="service-instagram" href={service.instagram} target="_blank" rel="noreferrer">
                  Ver profissional no Instagram ↗
                </a>
              </div>
              <span className="slide-number" aria-hidden="true">0{index + 1}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

