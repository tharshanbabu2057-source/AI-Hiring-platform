import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./main.css";
import KanbanBoard from "./pages/KanbanBoard";
import ManageJobs from "./pages/ManageJobs";
import Login from "./pages/Login";
import Register from "./pages/Register";
import PostJob from "./pages/PostJob";
import Jobs from "./pages/Jobs";
import UploadResume from "./pages/UploadResume";
import Dashboard from "./pages/Dashboard";
import MyApplications from "./pages/MyApplications";
import VerifyOtp from "./pages/VerifyOtp";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        <Route path="/jobs" element={<Jobs />} />

        <Route path="/upload-resume" element={<UploadResume />} />

        <Route path="/dashboard" element={<Dashboard />} />

        <Route path="/kanban" element={<KanbanBoard />} />

        <Route path="/post-job" element={<PostJob />} />

        <Route path="/manage-jobs" element={<ManageJobs />} />


        <Route path="/my-applications" element={<MyApplications />} />
        <Route path="/verify-otp" element={<VerifyOtp />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
