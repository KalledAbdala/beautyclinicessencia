import clinic from "../data/client.js";

const reviewLink = clinic.map + "?hl=pt-BR";

export default function ExperienceSection() {
  return (
    <section className="experience-section section-pad" id="experiencia" aria-labelledby="experience-title">
      <div className="experience-intro">
        <small>Uma clínica criada por mulheres, para mulheres</small>
        <h2 id="experience-title">A beleza começa quando você se sente acolhida.</h2>
        <p>
          A Essência acredita que o cuidado vai além do espelho. A proposta da clínica
          é oferecer um momento de autoestima, confiança e amor-próprio, com respeito
          e carinho em cada atendimento.
        </p>
        <a className="button button-light" href={clinic.instagram} target="_blank" rel="noreferrer">
          Conheça a nossa essência <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="experience-proof">
        <div className="google-rating">
          <span className="rating-stars">★★★★★</span>
          <strong>{clinic.rating}</strong>
          <span>{clinic.reviewCount} avaliações no Google</span>
        </div>
        <div className="experience-list">
          {clinic.experience.map((item, index) => (
            <article data-enter key={item}>
              <span>0{index + 1}</span><p>{item}</p>
            </article>
          ))}
        </div>
        <a className="review-link" href={reviewLink} target="_blank" rel="noreferrer">
          Ver perfil e avaliações no Google <span aria-hidden="true">↗</span>
        </a>
      </div>
    </section>
  );
}
