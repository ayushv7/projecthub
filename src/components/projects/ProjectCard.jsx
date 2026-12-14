import { Link } from "react-router-dom";
function ProjectCard({ project, onTogglePin, onDeleteProject }) {
  const { title, description, status, category, isPinned, updatedAt } = project;
  return (
    <div className="project-card">
      <div className={`card-header ${isPinned ? "pin" : "unpin"}`}>
        {isPinned && <span>📍️</span>}
        <Link to={`/projects/${project.id}`}>
        <h3 className="title">{title}</h3>
        </Link>
      </div>
      <p className="description">{description}</p>
      <div className="card-footer">
        <span
          className={`status-badge ${status.toLowerCase().replace(" ", "-")}`}
        >
          {status}
        </span>
        <span className="category-tag">{category}</span>
        <span className="updated-date">{updatedAt}</span>
        <button className="pin-btn" onClick={() => onTogglePin(project.id)}>
          {isPinned ? "📍" : "📌"}
        </button>
        <button
          className="delete-btn"
          onClick={() => onDeleteProject(project.id)}
          title="Delete project"
        >
          🗑️
        </button>
      </div>
    </div>
  );
}
export default ProjectCard;
