import SectionTitle from './SectionTitle';
import ProjectCard from './ProjectCard';
import projects from '../data/projectsData';

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionTitle index="03" title="Projects" />

        <ul className="project-grid">
          {projects.map((project, index) => (
            // Stagger the reveal across each row of three.
            <li key={project.title} data-reveal style={{ '--reveal-delay': `${(index % 3) * 90}ms` }}>
              <ProjectCard {...project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
