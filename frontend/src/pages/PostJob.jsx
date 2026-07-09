import { useState, useEffect } from "react";
import API from "../services/api";
import { Link, useNavigate } from "react-router-dom";

function PostJob() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [skills, setSkills] = useState("");
  const [company, setCompany] = useState("");
  const [salary, setSalary] = useState("");
  const [location, setLocation] = useState("");
  const [deadline, setDeadline] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "recruiter") {
      alert("Access Denied");

      navigate("/jobs");
    }
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await API.post(
        "/jobs/create",
        {
          title,
          company,
          description,
          skills,
          salary,
          location,
          deadline,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
        },
      );
      alert(response.data.message);

      setTitle("");
      setDescription("");
      setSkills("");
    } catch (error) {
      alert(error.response?.data?.message || "Failed to Create Job");
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Create Job</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Job Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <br />
        <br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Skills (Java, React, MySQL)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Company Name"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Salary (e.g. 12 LPA)"
          value={salary}
          onChange={(e) => setSalary(e.target.value)}
        />

        <br />
        <br />

        <input
          type="text"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <br />
        <br />

        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
        />

        <br />
        <br />

        <button type="submit">Create Job</button>
      </form>
    </div>
  );
}

export default PostJob;
