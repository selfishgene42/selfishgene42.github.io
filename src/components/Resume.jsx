import SectionTitle from './SectionTitle';
import ResumeItem from './ResumeItem';
import { education, experience } from '../data/resumeData';

export default function Resume() {
  return (
    <section id="resume" className="resume">
      <div className="container">
        <SectionTitle title="Resume" />

        <div className="row">
          <div data-aos="fade-up">
            <h3 className="resume-title">Education</h3>
            {education.map((item, index) => (
              <ResumeItem key={index} {...item} />
            ))}
          </div>

          <div data-aos="fade-up" data-aos-delay="100">
            <h3 className="resume-title">Professional Experience</h3>
            {experience.map((item, index) => (
              <ResumeItem key={index} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
