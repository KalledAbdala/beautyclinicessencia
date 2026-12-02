import clinic from "../data/client.js";

export default function TeamSection() {
  return (
    <section className="team-section section-pad" id="equipe" aria-labelledby="team-title">
      <div className="section-heading">
        <div>
          <small>As profissionais</small>
          <h2 id="team-title">Um time feito de talentos.</h2>
        </div>
        <p>Cada profissional traz seu olhar e sua especialidade para o espaço Essência.</p>
      </div>
      <div className="team-grid">
        {clinic.team.map((person, index) => (
          <article className="team-card" key={person.name} data-enter>
            <div className="team-portrait">
              <img src={person.photo} alt={`Retrato de ${person.name}`} loading="lazy" />
              <span aria-hidden="true">0{index + 1}</span>
            </div>
            <small className="team-role">{person.role}</small>
            <h3>{person.name}</h3>
            <p>{person.description}</p>
            <a href={person.instagram} target="_blank" rel="noreferrer" aria-label={`Ver Instagram de ${person.name}`}>
              Instagram <span aria-hidden="true">↗</span>
            </a>
          </article>
        ))}
      </div>
      <a className="instagram-link" href={clinic.instagram} target="_blank" rel="noreferrer">
        Acompanhe o dia a dia no Instagram <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
