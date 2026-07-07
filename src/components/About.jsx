import SectionTitle from './SectionTitle';

export default function About() {
  return (
    <section id="about" className="about">
      <div className="container">
        <SectionTitle title="About" />

        <div className="row">
          <div className="col-lg-4" data-aos="fade-right">
            <img src="/img/mainprofile.jpg" className="img-thumbnail" alt="profile picture" />
          </div>
          <div className="col-lg-8 pt-4 pt-lg-0 content" data-aos="fade-left">
            <h3>Software Engineer &amp; Integration Analyst</h3>
            <p>
              I am a Computer Engineering graduate from Binus University, specializing in
              Intelligent Embedded Systems. With a strong foundation in both hardware and
              software design, I am passionate about building smart systems that bridge the
              gap between the physical and digital worlds. I firmly believe that artificial
              intelligence and embedded technologies will continue to transform industries
              and improve everyday life.
            </p>
            <p>
              Currently, I serve as a Business and Integration Architecture Analyst at
              Accenture in Jakarta, where I focus on system modernization, cloud migration,
              and platform architecture. I am actively expanding my expertise in DevOps
              technologies, including Kubernetes and AWS, while also pursuing full-stack web
              development and data science in my personal time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
