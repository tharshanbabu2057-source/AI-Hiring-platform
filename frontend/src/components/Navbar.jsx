import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const handleLogout = () => {
    localStorage.clear();

    navigate("/");
  };

  return (
    <div
      style={{
        padding: "15px",
        backgroundColor: "#1e293b",
        color: "white",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        marginBottom: "20px",
      }}
    >
      <h2 style={{ marginRight: "20px", color: "white" }}>AI Hiring System</h2>
      <Link to="/jobs">
        <button>Jobs</button>
      </Link>{" "}
      {role === "candidate" && (
        <Link to="/upload-resume">
          <button>Upload Resume</button>
        </Link>
      )}{" "}
      {role === "recruiter" && (
        <Link to="/dashboard">
          <button>Dashboard</button>
        </Link>
      )}{" "}
      {role === "recruiter" && (
        <Link to="/post-job">
          <button>Create Job</button>
        </Link>
      )}{" "}
      {role === "recruiter" && (
        <Link to="/kanban">
          <button>Kanban</button>
        </Link>
      )}{" "}
      {role === "recruiter" && (
        <Link to="/manage-jobs">
          <button>Managejobs</button>
        </Link>
      )}{" "}
      {role === "candidate" && (
        <Link to="/my-applications">
          <button>My Applications</button>
        </Link>
      )}
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Navbar;
