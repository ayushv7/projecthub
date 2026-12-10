import { useParams, Link } from "react-router-dom";

function ProjectDetails({projects}){
    const { id } = useParams();
    const project  = projects.find((p) => p.id === id);
    if(!project) return (<><p>Project not found</p> <Link to="/projects">Back</Link></>);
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