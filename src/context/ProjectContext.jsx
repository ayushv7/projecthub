import { createContext, useContext, useState, useEffect } from "react";
import { INITIAL_PROJECTS } from "../mock/projects";
import { INITIAL_TASKS } from "../mock/tasks";

const ProjectContext = createContext();

export function ProjectProvider({ children }) {
  const [projects, setprojects] = useState(() => {
    const saved = localStorage.getItem("projecthub_projects");
    return saved ? JSON.parse(saved) : INITIAL_PROJECTS;
  });

  useEffect(() => {
    localStorage.setItem("projecthub_projects", JSON.stringify(projects));
  }, [projects]);

  const [tasks, settasks] = useState(() => {
    const saved = localStorage.getItem("projecthub_tasks");
    return saved ? JSON.parse(saved) : INITIAL_TASKS;
  });

  useEffect(() => {
    localStorage.setItem("projecthub_tasks", JSON.stringify(tasks));
  }, [tasks]);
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

  function handleUpdateTaskStatus(taskId, newStatus) {
    settasks(
      tasks.map((task) => {
        if (task.id == taskId) {
          return { ...task, status: newStatus };
        }
        return task;
      }),
    );
  }

  function handleAddProject(newProject) {
    setprojects([newProject, ...projects]);
  }
  function handleAddTask(newTask) {
    settasks([newTask, ...tasks]);
  }

  function handleDeleteProject(idToDelete) {
    setprojects(projects.filter((project) => project.id !== idToDelete));
    settasks(tasks.filter((task) => task.projectId !== idToDelete));
  }

  function handleDeleteTask(taskId) {
    settasks(tasks.filter((task) => task.id !== taskId));
  }

  return (
    <ProjectContext.Provider
      value={{
        projects,
        tasks,
        handleTogglePin,
        handleAddProject,
        handleDeleteProject,
        handleAddTask,
        handleUpdateTaskStatus,
        handleDeleteTask,
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

export function useProjects() {
  return useContext(ProjectContext);
}
