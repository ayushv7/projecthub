import "./App.css";
import AppLayout from "./components/layout/AppLayout";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import { useState } from "react";
import { INITIAL_PROJECTS } from "./mock/projects";
function App() {
  const [projects, setprojects] = useState(INITIAL_PROJECTS);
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
  function handleAddProject(newProject) {
    setprojects([newProject, ...projects]);
  }
  return (
    <AppLayout>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard projects={projects} onTogglePin={handleTogglePin} />
          }
        ></Route>
        <Route
          path="/projects"
          element={
            <Projects
              projects={projects}
              onTogglePin={handleTogglePin}
              onAddProject={handleAddProject}
            />
          }
        ></Route>
      </Routes>
    </AppLayout>
  );
}

export default App;
