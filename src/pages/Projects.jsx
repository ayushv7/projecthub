import { useState } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import ProjectCard from '../components/projects/ProjectCard';


function Projects() {
    const [projects, setprojects] = useState(INITIAL_PROJECTS);

    return (
        <>
        <div className="projects-grid">
            {
                projects.map((project) => (
                    <ProjectCard key={project.id} project={project} />
                    
                ))
            }
            </div>
        </>
    )
}

export default Projects;