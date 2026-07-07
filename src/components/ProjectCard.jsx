export default function ProjectCard({ title, description, Icon, repoUrl, delay }) {
  return (
    <div className="col-lg-4 col-md-6 icon-box" data-aos="fade-up" data-aos-delay={delay}>
      <div className="icon"><Icon /></div>
      <h4 className="title"><a href={repoUrl || '#'}>{title}</a></h4>
      <p className="description">
        {description}
        {repoUrl && (
          <>
            <br />
            <a href={repoUrl} target="_blank" rel="noopener noreferrer">Repository</a>
          </>
        )}
      </p>
    </div>
  );
}
