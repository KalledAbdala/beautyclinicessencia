export default function PhotoCard({ photo, title, children, style }) {
  return <article className="photo-card" style={style}>
    <img src={photo} alt="" loading="lazy" />
    <h3>{title}</h3><p>{children}</p>
  </article>;
}
