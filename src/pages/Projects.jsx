import { useState } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import ProjectCard from "../components/projects/ProjectCard";

function Projects() {
  const [projects, setprojects] = useState(INITIAL_PROJECTS);
  const [searchQuery, setSearchQuery] = useState("");
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );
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
            
        </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
            onTogglePin={handleTogglePin}
          />
        ))}
      </div>
    </>
  );
}

export default Projects;
