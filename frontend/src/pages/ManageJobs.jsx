import { useEffect, useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";

function ManageJobs() {
  const [jobs, setJobs] = useState([]);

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

  const closeJob = async (jobId) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/jobs/${jobId}/close`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Job Closed");

      fetchJobs();
    } catch (error) {
      console.log(error);

      alert("Failed to Close Job");
    }
  };

  const reopenJob = async (jobId) => {
    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/jobs/${jobId}/reopen`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      alert("Job Reopened");

      fetchJobs();
    } catch (error) {
      console.log(error);

      alert("Failed to Reopen Job");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1>Manage Jobs</h1>

      {jobs.map((job) => (
        <div
          key={job.id}
          style={{
            border: "1px solid black",
            padding: "15px",
            marginBottom: "15px",
          }}
        >
          <h2>{job.title}</h2>

          <p>
            <strong>Company:</strong> {job.company}
          </p>

          <p>
            <strong>Status:</strong> {job.status}
          </p>

          {job.status === "open" ? (
            <button onClick={() => closeJob(job.id)}>Close Job</button>
          ) : (
            <button onClick={() => reopenJob(job.id)}>Reopen Job</button>
          )}
        </div>
      ))}
    </div>
  );
}

export default ManageJobs;
