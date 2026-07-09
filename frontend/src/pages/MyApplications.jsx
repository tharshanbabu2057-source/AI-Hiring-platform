import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function MyApplications() {
  const [applications, setApplications] = useState([]);
  const [stats, setStats] = useState({
    applied: 0,
    shortlisted: 0,
    interview: 0,
    selected: 0,
    rejected: 0,
  });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      const userId = localStorage.getItem("userId");

      const response = await API.get(`/applications/user/${userId}`);

      console.log(response.data);

      setApplications(response.data);

      setApplications(response.data);
      const data = response.data;

      setStats({
        applied: data.filter((app) => app.status === "Applied").length,

        shortlisted: data.filter((app) => app.status === "Shortlisted").length,

        interview: data.filter((app) => app.status === "Interview").length,

        selected: data.filter((app) => app.status === "Selected").length,

        rejected: data.filter((app) => app.status === "Rejected").length,
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1>My Applications</h1>
      <div
        style={{
          display: "flex",
          gap: "25px",
          marginBottom: "20px",
          flexWrap: "wrap",
        }}
      >
        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#2563eb",
          }}
        >
          Applied: {stats.applied}
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#f59e0b",
          }}
        >
          Shortlisted: {stats.shortlisted}
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#8b5cf6",
          }}
        >
          Interview: {stats.interview}
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#16a34a",
          }}
        >
          Selected: {stats.selected}
        </div>

        <div
          style={{
            fontSize: "20px",
            fontWeight: "bold",
            color: "#dc2626",
          }}
        >
          Rejected: {stats.rejected}
        </div>
      </div>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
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
              Company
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
                {app.jobTitle}
              </td>
              <td
                style={{
                  border: "1px solid #ddd",
                  padding: "10px",
                  textAlign: "center",
                }}
              >
                {app.company}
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
                    padding: "5px 10px",
                    borderRadius: "10px",

                    color: "white",
                    backgroundColor:
                      app.status === "Applied"
                        ? "#2563eb"
                        : app.status === "Shortlisted"
                          ? "#f59e0b"
                          : app.status === "Interview"
                            ? "#8b5cf6"
                            : app.status === "Selected"
                              ? "#16a34a"
                              : app.status === "Rejected"
                                ? "#dc2626"
                                : "#6b7280",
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

export default MyApplications;
