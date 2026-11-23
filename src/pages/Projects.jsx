import { useState } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import ProjectCard from "../components/projects/ProjectCard";
import NewProjectModal from "../components/projects/NewProjectModal";

function Projects({ projects, onTogglePin, onAddProject, onDeleteProject }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const filteredProjects = projects.filter((project) => {
    const matchesSearch = project.title
      .toLowerCase()
      .includes(searchQuery.toLocaleLowerCase());
    const matchesStatus =
      selectedStatus === "All" || project.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });
  const STATUS_OPTIONS = [
    "All",
    "In Progress",
    "Completed",
    "Planning",
    "On Hold",
  ];

  return (
    <>
      <div className="projects-toolbar">
        <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
          + New Project
        </button>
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
              onTogglePin={onTogglePin}
              onDeleteProject={onDeleteProject}
            />
          ))}
        </div>
      )}
      <NewProjectModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onAddProject={onAddProject}/>
    </>
  );
}

export default Projects;
