import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [roleFilter, setRoleFilter] = useState("");
  const [companyFilter, setCompanyFilter] = useState("");
  const [locationFilter, setLocationFilter] = useState("");
  const [salaryFilter, setSalaryFilter] = useState("");

  useEffect(() => {
    fetchJobs();
  }, []);

  const fetchJobs = async () => {
    try {
      const response = await API.get("/jobs");

      setJobs(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleApply = async (jobId) => {
    try {
      const userId = localStorage.getItem("userId");

      const response = await API.post("/applications/apply", {
        userId,
        jobId,
      });

      alert(`Applied Successfully\nMatch Score: ${response.data.matchScore}%`);
    } catch (error) {
      alert(error.response?.data?.message || "Application Failed");
    }
  };

  const filteredJobs = jobs.filter((job) => {
    return (
      job.title.toLowerCase().includes(roleFilter.toLowerCase()) &&
      job.company.toLowerCase().includes(companyFilter.toLowerCase()) &&
      job.location.toLowerCase().includes(locationFilter.toLowerCase()) &&
      (salaryFilter === "" || parseInt(job.salary) >= parseInt(salaryFilter))
    );
  });

  return (
    <div>
      <Navbar />

      <div style={{ padding: "20px" }}>
        <h1>Available Jobs</h1>

        <Link to="/upload">
          <button>Upload Resume</button>
        </Link>

        <br />
        <br />

        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "flex-start",
          }}
        >
          {/* FILTER PANEL */}

          <div
            style={{
              width: "280px",
              background: "white",
              padding: "20px",
              borderRadius: "12px",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <h2>Filters</h2>

            <br />

            <input
              type="text"
              placeholder="Job Role"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Company"
              value={companyFilter}
              onChange={(e) => setCompanyFilter(e.target.value)}
            />

            <br />
            <br />

            <input
              type="text"
              placeholder="Location"
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
            />

            <br />
            <br />

            <input
              type="number"
              placeholder="Minimum Package (LPA)"
              value={salaryFilter}
              onChange={(e) => setSalaryFilter(e.target.value)}
            />
          </div>

          {/* JOB LIST */}

          <div style={{ flex: 1 }}>
            {filteredJobs.map((job) => (
              <div
                key={job.id}
                style={{
                  background: "white",
                  padding: "20px",
                  marginBottom: "20px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                }}
              >
                <h2
                  style={{
                    color: "#2563eb",
                  }}
                >
                  {job.title}
                </h2>

                <h3>{job.company}</h3>

                <br />

                <p>
                  <strong>Description:</strong> {job.description}
                </p>

                <br />

                <p>
                  <strong>Skills:</strong> {job.skills}
                </p>

                <br />

                <p>
                  <strong>Salary:</strong> {job.salary}
                </p>

                <br />

                <p>
                  <strong>Location:</strong> {job.location}
                </p>

                <br />

                <p>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      backgroundColor: job.status === "open" ? "green" : "red",
                      color: "white",
                      padding: "5px 12px",
                      borderRadius: "20px",
                    }}
                  >
                    {job.status}
                  </span>
                </p>

                <br />

                <p>
                  <strong>Deadline:</strong>{" "}
                  {new Date(job.deadline).toLocaleDateString()}
                </p>

                <br />

                {job.status === "open" ? (
                  <button onClick={() => handleApply(job.id)}>Apply</button>
                ) : (
                  <button disabled>Closed</button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Jobs;
