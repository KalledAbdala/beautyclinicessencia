import clinic from "../data/client.js";
import "../styles/clinic-media.css";

function PhotoCard({ photo, index }) {
  return (
    <figure className="clinic-media-card" data-scroll-reveal>
      <div className="clinic-media-frame">
        <img src={photo.src} alt={photo.alt} loading="lazy" />
        <span className="clinic-media-index" aria-hidden="true">0{index + 1}</span>
      </div>
      <figcaption>
        <span>{photo.category}</span>
        <strong>{photo.caption}</strong>
      </figcaption>
    </figure>
  );
}

function VideoCard({ video, index }) {
  return (
    <figure className="clinic-media-card clinic-video-card" data-scroll-reveal>
      <div className="clinic-media-frame">
        <video controls playsInline preload="metadata" aria-label={video.title}>
          <source src={video.src} type="video/mp4" />
          Seu navegador não consegue reproduzir este vídeo.
        </video>
        <span className="clinic-media-index" aria-hidden="true">V{index + 1}</span>
      </div>
      <figcaption>
        <span>Vídeo · Essência Beauty Clinic</span>
        <strong>{video.title}</strong>
        <p>{video.caption}</p>
      </figcaption>
    </figure>
  );
}

export default function ClinicMediaSection() {
  const items = [
    ...clinic.mediaPhotos.slice(0, 3).map((photo, index) => ({ type: "photo", photo, index })),
    ...clinic.videos.map((video, index) => ({ type: "video", video, index })),
    ...clinic.mediaPhotos.slice(3, 7).map((photo, index) => ({ type: "photo", photo, index: index + 3 })),
    { type: "photo", photo: clinic.mediaPhotos[7], index: 7 },
  ];

  return (
    <section className="clinic-media-section section-pad" id="galeria" aria-labelledby="clinic-media-title">
      <div className="section-heading clinic-media-heading">
        <div>
          <small>Um pouco da Essência</small>
          <h2 id="clinic-media-title">Beleza que ganha vida nos detalhes.</h2>
        </div>
        <p>Conheça os registros e trabalhos compartilhados pela equipe da clínica.</p>
      </div>
      <div className="clinic-media-grid">
        {items.map((item) => item.type === "video"
          ? <VideoCard key={item.video.src} video={item.video} index={item.index} />
          : <PhotoCard key={item.photo.src} photo={item.photo} index={item.index} />)}
      </div>
      <a className="instagram-link" href={clinic.instagram} target="_blank" rel="noreferrer">
        Ver mais no Instagram <span aria-hidden="true">↗</span>
      </a>
    </section>
  );
}
