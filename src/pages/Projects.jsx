import { useState } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import ProjectCard from "../components/projects/ProjectCard";

function Projects() {
  const [projects, setprojects] = useState(INITIAL_PROJECTS);
  function handleTogglePin(ifToToggle) {
    setprojects(
      projects.map((project) => {
        if (project.id == idToToggle) {
          return { ...project, isPinned: !project.ispinned };
        }
        return project;
      }),
    );
  }
  return (
    <>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </>
  );
}

export default Projects;
