import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import API from "../services/api";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "recruiter") {
      alert("Access Denied");

      navigate("/jobs");
    }
  }, []);

  const handleLogout = () => {
    localStorage.clear();

    navigate("/");
  };

  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");

      setApplications(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <h1>Recruiter Dashboard</h1>

  

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "20px",
          backgroundColor: "white",
          boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        }}
      >
        <thead>
          <tr>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                backgroundColor: "#1e293b",
                color: "white",
              }}
            >
              Application ID
            </th>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                backgroundColor: "#1e293b",
                color: "white",
              }}
            >
              Candidate
            </th>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                backgroundColor: "#1e293b",
                color: "white",
              }}
            >
              Job Title
            </th>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                backgroundColor: "#1e293b",
                color: "white",
              }}
            >
              Status
            </th>
            <th
              style={{
                border: "1px solid #ddd",
                padding: "12px",
                backgroundColor: "#1e293b",
                color: "white",
              }}
            >
              Match Score
            </th>
          </tr>
        </thead>

        <tbody>
          {applications.map((app) => (
            <tr key={app.id}>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {app.id}
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {app.candidateName}
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {app.jobTitle}
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                <span
                  style={{
                    padding: "1px 5px",
                    borderRadius: "1px",
                    backgroundColor:
                      app.status === "Selected"
                        ? "green"
                        : app.status === "Rejected"
                          ? "red"
                          : app.status === "Interview"
                            ? "orange"
                            : app.status === "Shortlisted"
                              ? "#8b5cf6"
                              : "#0ea5e9",
                    color: "white",
                  }}
                >
                  {app.status}
                </span>
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                  color:
                    app.matchScore >= 80
                      ? "green"
                      : app.matchScore >= 50
                        ? "orange"
                        : "red",
                  fontWeight: "bold",
                }}
              >
                {app.matchScore}%
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;
