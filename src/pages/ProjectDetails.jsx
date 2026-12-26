import { useParams, Link } from "react-router-dom";
import { useState } from "react";
function ProjectDetails({
  projects,
  tasks,
  onAddTask,
  onUpdateTaskStatus,
  onDeleteTask,
}) {
  const { id } = useParams();
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const projectTasks = tasks.filter((t) => t.projectId === id);
  const project = projects.find((p) => p.id === id);
  if (!project)
    return (
      <>
        <p>Project not found</p> <Link to="/projects">Back</Link>
      </>
    );
  function handleSubmit(e) {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    onAddTask({
      id: `task-${Date.now()}`,
      projectId: id,
      title: newTaskTitle.trim(),
      status: "To Do",
    });
    setNewTaskTitle("");
  }
  return (
    <>
      <Link to="/projects"> Back to Projects</Link>
      <div className="project-detail">
        <h1>{project.title}</h1>
        <h4>{project.description}</h4>
        <h4>{project.status}</h4>
        <h4>{project.category}</h4>
        <h4>{project.updatedAt}</h4>
      </div>
      <form className="add-task-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="New task title..."
          value={newTaskTitle}
          onChange={(e) => setNewTaskTitle(e.target.value)}
        />
        <button type="submit">Add Task</button>
      </form>
      <div className="tasks-section">
        <h2>Tasks ({projectTasks.length})</h2>
        {projectTasks.length === 0 ? (
          <p>No tasks yet.</p>
        ) : (
          <div className="tasks-list">
            {projectTasks.map((task) => (
              <div key={task.id} className="task-item">
                <span className="task-title">{task.title}</span>
                <select
                  value={task.status}
                  onChange={(e) => onUpdateTaskStatus(task.id, e.target.value)}
                >
                  <option value="To Do">To Do</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Completed">Completed</option>
                  <option value="On Hold">On Hold</option>
                </select>
                <button
                  type="button"
                  className="delete-btn"
                  onClick={() => onDeleteTask(task.id)}
                >
                  🗑️
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
export default ProjectDetails;
