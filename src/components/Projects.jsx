import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import projects from '../data/projectsData';

export default function Projects() {
  return (
    <section id="project" className="services">
      <div className="container">
        <SectionTitle title="Project Experience" />

        <div className="row">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
}
