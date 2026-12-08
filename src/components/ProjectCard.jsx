import { TbArrowUpRight } from 'react-icons/tb';

export default function ProjectCard({ title, description, Icon, repoUrl }) {
  return (
    <article className="card">
      <div className="card-icon" aria-hidden="true">
        <Icon />
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-text">{description}</p>
      {repoUrl && (
        <a className="card-link" href={repoUrl} target="_blank" rel="noopener noreferrer">
          View repository <TbArrowUpRight aria-hidden="true" />
          <span className="sr-only"> for {title} (opens in a new tab)</span>
        </a>
      )}
    </article>
  );
}
