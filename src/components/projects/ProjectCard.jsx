function ProjectCard({project}) {
    const {title, description, status, category, isPinned, updatedAt} = project;
    return (
        <div className="project-card">
            <div className="card-header"><span></span><h3 className="title">{title}</h3></div>
            <p className="description">{description}</p>
            <div className="card-footer"></div>
        </div>
    )
}
export default ProjectCard;