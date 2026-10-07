function ProjectCard({ project }) {
  const { title, description, status, category, isPinned, updatedAt } = project;
  return (
    <div className="project-card">
      <div className="card-header">
        {isPinned && <span>📍️</span>}
        <h3 className="title">{title}</h3>
      </div>
      <p className="description">{description}</p>
      <div className="card-footer">
        <span
          className={`status-badge ${status.toLowerCase().replace(" ", "-")}`}
        >
          {status}
        </span>
        <span className="categoroy-tag">{category}</span>
        <span className="updated-date">{updatedAt}</span>
      </div>
    </div>
  );
}
export default ProjectCard;
