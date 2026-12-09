import { useParams, Link } from "react-router-dom";

function ProjectDetails({projects}){
    const { id } = useParams();
    const project  = projects.find((p) => p.id === id);
    if(!project) return (<><p>Project not found</p> <Link to="/projects">Back</Link></>);
}
export default ProjectDetails;