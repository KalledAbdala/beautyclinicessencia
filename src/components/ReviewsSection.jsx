import clinic from "../data/client.js";
import "../styles/reviews.css";

export default function ReviewsSection() {
  return (
    <section className="reviews-section section-pad" id="avaliacoes" aria-labelledby="reviews-title">
      <div className="section-heading reviews-heading">
        <div>
          <small>Experiências reais</small>
          <h2 id="reviews-title">Quem viveu, recomenda.</h2>
        </div>
        <div className="reviews-score">
          <span className="rating-stars" aria-label="5 de 5 estrelas">★★★★★</span>
          <strong>{clinic.rating}</strong>
          <span>{clinic.reviewCount} avaliações no Google</span>
        </div>
      </div>

      <div className="reviews-grid">
        {clinic.reviews.map((review, index) => (
          <article className="review-card" data-scroll-reveal key={review.name}>
            <span className="review-card-stars" aria-label="5 de 5 estrelas">★★★★★</span>
            <blockquote>“{review.quote}”</blockquote>
            <footer>
              <span className="review-avatar" aria-hidden="true">{review.name.charAt(0)}</span>
              <span>{review.name}</span>
              <small>Google</small>
            </footer>
            <span className="review-card-index" aria-hidden="true">0{index + 1}</span>
          </article>
        ))}
      </div>

      <a className="instagram-link reviews-google-link" href={clinic.googleReviewsUrl} target="_blank" rel="noreferrer">
        Ler as avaliações no Google <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
