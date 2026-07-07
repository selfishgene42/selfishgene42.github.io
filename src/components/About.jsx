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
            <h3>Software Engineer &amp; Data Analyst.</h3>
            <p>
              Well hello people, Rafdy&apos;s here. I graduated Binus University, in Bachelor of
              Science in Computer Engineering with Intelligent Embedded Systems Concentration in
              September 2020. I really love to build things in the terms of electrical and software
              design! I&apos;ve always been dreaming of making robots since a kid. It&apos;s like
              giving life to inanimate objects. I believe that in the future smart systems with
              artificial intelligence will have a huge impact to people&apos;s life.
            </p>
            <p>
              Now I work as Business and Integration Arch Analyst at IT Consultant in Jakarta.
              Currently I&apos;m expanding my skill set on DevOps technologies like Kubernetes, AWS,
              and other platform-related things. During my free time I enjoy learning full stack web
              development and data science including machine learning and deep learning.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
