export default function SectionTitle({ index, title }) {
  return (
    <div className="section-title" data-reveal>
      {index && <span className="section-index">{index}</span>}
      <h2>{title}</h2>
    </div>
  );
}
