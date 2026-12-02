import clinic from "../data/client.js";

function ContactSection() {
  return (
    <section className="contact-section section-pad" id="contato" aria-labelledby="contact-title">
      <div className="contact-lead">
        <small>Seu próximo momento começa aqui</small>
        <h2 id="contact-title">Vamos cuidar de você?</h2>
        <p>Fale com a equipe para conhecer os serviços, tirar dúvidas e combinar seu horário.</p>
        <a className="button button-dark" href={clinic.whatsapp()} target="_blank" rel="noreferrer">
          Chamar no WhatsApp <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="contact-grid">
        <article className="contact-card">
          <small>Visite a clínica</small>
          <h3>{clinic.location}</h3>
          <p>{clinic.address}</p>
          <iframe
            className="contact-map"
            src={clinic.mapEmbed}
            title={`Localização da ${clinic.name} no Google Maps`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
          <a href={clinic.map} target="_blank" rel="noreferrer">Abrir no Google Maps ↗</a>
        </article>
        <article className="contact-card">
          <small>Horários</small>
          <ul>{clinic.hours.map(([day, hours]) => <li key={day}><span>{day}</span><b>{hours}</b></li>)}</ul>
        </article>
        <article className="contact-card">
          <small>Fale com a equipe</small>
          <a className="phone-link" href={clinic.phoneLink}>{clinic.phone}</a>
          <a href={clinic.whatsapp()} target="_blank" rel="noreferrer">WhatsApp para agendamento ↗</a>
        </article>
      </div>
    </section>
  );
}

export default ContactSection;
