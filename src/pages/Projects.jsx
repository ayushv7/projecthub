import { useState } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import ProjectCard from "../components/projects/ProjectCard";

function Projects() {
  const [projects, setprojects] = useState(INITIAL_PROJECTS);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title.toLowerCase().includes(searchQuery.toLocaleLowerCase());
    const matchesStatus = selectedStatus === "All" || project.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const STATUS_OPTIONS = [
    "All",
    "In Progress",
    "Completed",
    "Planning",
    "On Hold",
  ];
  function handleTogglePin(idToToggle) {
    setprojects(
      projects.map((project) => {
        if (project.id == idToToggle) {
          return { ...project, isPinned: !project.isPinned };
        }
        return project;
      }),
    );
  }
  return (
    <>
      <div className="projects-toolbar">
        <input
          type="text"
          placeholder="Search projects..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="search-input"
        />
        <div className="status-filters">
          {STATUS_OPTIONS.map((status) => (
            <button
              key={status}
              className={`filter-btn ${selectedStatus === status ? "active" : ""}`}
              onClick={() => setSelectedStatus(status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>
      {filteredProjects.length === 0 ? (
        <div className="empty-state">
          <p>No projects found</p>
        </div>
      ) : (
        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onTogglePin={handleTogglePin}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default Projects;
