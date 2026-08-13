import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

//import CreateProject from "./pages/CreateProject";
//import ProjectDetails from "./pages/ProjectDetails";
import Dashboard from "./pages/Dashboard";
import Kanban from "./pages/KanbanBoard";
import { useParams } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

function KanbanWrapper() {
  const { milestoneId } = useParams();
  return <Kanban milestoneId={milestoneId} />;
}

function App() {
  return (
    <BrowserRouter>
      
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        {/* <Route
          path="/create-project"
          element={<CreateProject />}
        /> */}

        {/*<Route
          path="/project/:id"
          element={<ProjectDetails />}
        />*/}
      <Route element={<ProtectedRoute />}>  
        <Route
          path="/dashboard"
          element={<Dashboard />}
        />
        <Route
          path="/milestones/:milestoneId/kanban"
          element={<KanbanWrapper />}
        />
      </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;