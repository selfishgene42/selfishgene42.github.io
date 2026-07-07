export default function ResumeItem({ title, period, subtitle, description, responsibilities }) {
  return (
    <div className="resume-item">
      <h4>{title}</h4>
      <h5>{period}</h5>
      {subtitle && <p><em>{subtitle}</em></p>}
      {description && <p>{description}</p>}
      {responsibilities && (
        <ul>
          {responsibilities.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
