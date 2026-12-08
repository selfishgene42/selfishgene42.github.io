import SectionTitle from './SectionTitle';
import ResumeItem from './ResumeItem';
import { experience, certifications, education, activities } from '../data/resumeData';

function Timeline({ heading, items }) {
  return (
    <div className="resume-group">
      <h3 className="resume-heading" data-reveal>{heading}</h3>
      <ol className="timeline">
        {items.map((item) => (
          <ResumeItem key={`${item.title}-${item.period}`} {...item} />
        ))}
      </ol>
    </div>
  );
}

export default function Resume() {
  return (
    <section id="resume" className="section">
      <div className="container">
        <SectionTitle index="02" title="Resume" />

        <Timeline heading="Experience" items={experience} />

        <div className="resume-group">
          <h3 className="resume-heading" data-reveal>Certifications</h3>
          <ul className="cert-list">
            {certifications.map(({ name, issuer, date }) => (
              <li key={name} className="cert" data-reveal>
                <p className="cert-name">{name}</p>
                <p className="cert-meta">
                  {issuer} · {date}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <Timeline heading="Education" items={education} />
        <Timeline heading="Mentoring & Awards" items={activities} />
      </div>
    </section>
  );
}
