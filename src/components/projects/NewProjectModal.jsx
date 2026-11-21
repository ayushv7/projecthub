import { useState } from "react";

function NewProjectModal({isOpen, onClose, onAddProject}){
const [title, setTitle] = useState("");
const [description, setDescription] = useState("");
const [category, setCategory] = useState("Web");
const [status, setStatus] = useState("Planning");

if (!isOpen) return null;

function handleSubmit(e){
    
}
};
export default NewProjectModal;