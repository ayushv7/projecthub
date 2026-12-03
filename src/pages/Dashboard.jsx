import ProjectCard from "../components/projects/ProjectCard";

function Dashboard({ projects, onTogglePin, onDeleteProject }) {
  const totalProjects = projects.length;
  const inProgressCount = projects.filter(
    (p) => p.status === "In Progress",
  ).length;
  const completedCount = projects.filter(
    (p) => p.status === "Completed",
  ).length;
  const pinnedProjects = projects.filter((p) => p.isPinned);
  return (
    <>
      <div className="dashboard-container">
        <h1>Dashboard Overview</h1>

        <div className="stats-grid">
          <div className="stat-card">
            <h3>Total Projects</h3>
            <p className="stat-number">{totalProjects}</p>
          </div>
          <div className="stat-card">
            <h3>In Progress</h3>
            <p className="stat-number">{inProgressCount}</p>
          </div>
          <div className="stat-card">
            <h3>Completed</h3>
            <p className="stat-number">{completedCount}</p>
          </div>
        </div>
        <div className="pinned-section">
          <h2>Pinned Projects</h2>
          {pinnedProjects.length === 0 ? (
            <p>No pinned projects</p>
          ) : (
            <div className="projects-grid">
              {pinnedProjects.map((project) => (
                <ProjectCard key={project.id} project={project} onTogglePin={onTogglePin} onDeleteProject={onDeleteProject}/>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default Dashboard;
