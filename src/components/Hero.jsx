import clinic from "../data/client.js";

function followPointer(event) {
  if (event.pointerType !== "mouse") return;
  const art = event.currentTarget;
  const bounds = art.getBoundingClientRect();
  art.style.setProperty("--pointer-x", ((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
  art.style.setProperty("--pointer-y", ((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
}

function resetPointer(event) {
  event.currentTarget.style.removeProperty("--pointer-x");
  event.currentTarget.style.removeProperty("--pointer-y");
}

export default function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-copy">
        <small>Um espaço de cuidado em Votorantim</small>
        <p className="hero-overline">{clinic.descriptor}</p>
        <h1 id="hero-title">Um lugar para <em>se reencontrar.</em></h1>
        <p className="hero-description">
          Cuidado com os fios, a pele e o olhar. Um espaço criado por mulheres
          para mulheres, com acolhimento e atenção a cada detalhe.
        </p>
        <div className="hero-actions">
          <a className="button button-dark" href={clinic.whatsapp("Olá! Quero agendar um horário na Essência Beauty Clinic.")} target="_blank" rel="noreferrer">
            Agendar pelo WhatsApp <span aria-hidden="true">↗</span>
          </a>
          <a className="text-link" href="#servicos">Conheça a Essência <span aria-hidden="true">↓</span></a>
        </div>
        <div className="rating-note">
          <span aria-label="5 de 5 estrelas">★★★★★</span>
          <p><strong>{clinic.rating}</strong> no Google · {clinic.reviewCount} avaliações</p>
        </div>
      </div>
      <div className="hero-art" onPointerMove={followPointer} onPointerLeave={resetPointer} onPointerCancel={resetPointer}>
        <div className="hero-sun" aria-hidden="true" />
        <div className="hero-photo">
          <img src={clinic.hero} alt="Equipe da Essência Beauty Clinic reunida no espaço da clínica" fetchPriority="high" />
        </div>
        <div className="hero-note"><span>ESSÊNCIA</span><small>cuidado com alma</small></div>
        <div className="hero-caption"><span>BELEZA COM PROPÓSITO</span><span>VOTORANTIM · SP</span></div>
      </div>
    </section>
  );
}
