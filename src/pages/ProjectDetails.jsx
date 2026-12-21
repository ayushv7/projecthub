import { useParams, Link } from "react-router-dom";
import { useState } from "react";
function ProjectDetails({projects, tasks, onAddTask, onUpdateTaskStatus, onDeleteTask}){
    const { id } = useParams();
    const [newTaskTitile, setNewTaskTitle] = useState("");
    const projectTasks = tasks.filter((t) => t.projectId === id);
    const project  = projects.find((p) => p.id === id);
    if(!project) return (<><p>Project not found</p> <Link to="/projects">Back</Link></>);
    function handleSubmit(e){
        e.preventDefault();
        
    }
    return(
        <><Link to="/projects"> Back to Projects</Link>
        <div className="project-detail">
            <h1>{project.title}</h1>
            <h4>{project.description}</h4>
            <h4>{project.status}</h4>
            <h4>{project.category}</h4>
            <h4>{project.updatedAt}</h4>
        </div>
        </>
    );
}
export default ProjectDetails;