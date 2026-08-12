import { BrowserRouter, Routes, Route } from "react-router-dom";

import CreateProject from "./pages/CreateProject";
import ProjectDetails from "./pages/ProjectDetails";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/KanbanBoard";
import { useParams } from "react-router-dom";

function KanbanWrapper() {
  const { milestoneId } = useParams();
  return <Kanban milestoneId={milestoneId} />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/create-project"
          element={<CreateProject />}
        />

        <Route
          path="/project/:id"
          element={<ProjectDetails />}
        />

        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/milestones/:milestoneId/kanban"
          element={<KanbanWrapper />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;