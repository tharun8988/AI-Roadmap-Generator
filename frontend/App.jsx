import { createBrowserRouter, RouterProvider } from "react-router-dom";

// import Login from "./pages/Login";
// import Signup from "./pages/Signup";
// import Dashboard from "./pages/Dashboard";
import RoadmapReview from "./pages/RoadmapReview";

const router = createBrowserRouter([
    // {
    //     path: "/",
    //     element: <Dashboard />
    // },
    // {
    //     path: "/login",
    //     element: <Login />
    // },
    // {
    //     path: "/signup",
    //     element: <Signup />
    // },
    {
        path: "/roadmap-review/:projectId",
        element: <RoadmapReview />
    }
]);

function App() {
    return <RouterProvider router={router} />;
}

export default App;