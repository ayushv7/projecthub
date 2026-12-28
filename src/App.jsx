import "./App.css";
import AppLayout from "./components/layout/AppLayout";
import ProjectDetails from "./pages/ProjectDetails";
import { Routes, Route } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";

function App() {

  return (
    <AppLayout>
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              projects={projects}
              onTogglePin={handleTogglePin}
              onDeleteProject={handleDeleteProject}
            />
          }
        >
        </Route>
        <Route
          path="/projects"
          element={
            <Projects
              projects={projects}
              onTogglePin={handleTogglePin}
              onAddProject={handleAddProject}
              onDeleteProject={handleDeleteProject}
            />
          }
        >
        </Route>
        <Route
          path="/projects/:id"
          element={<ProjectDetails projects={projects} tasks={tasks} onAddTask={handleAddTask} onUpdateTaskStatus={handleUpdateTaskStatus} onDeleteTask={handleDeleteTask} />}
        />
      </Routes>
    </AppLayout>
  );
}

export default App;
