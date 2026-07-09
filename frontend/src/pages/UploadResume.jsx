import { useState , useEffect} from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Navbar from "../components/Navbar";

function UploadResume() {

  const [resume, setResume] = useState(null);

  const navigate = useNavigate();

useEffect(() => {

  const role = localStorage.getItem("role");

  if (role !== "candidate") {

    alert("Access Denied");

    navigate("/dashboard");

  }

}, []);

  const handleUpload = async (e) => {

    e.preventDefault();

    try {

      const formData = new FormData();

      formData.append(
        "userId",
        localStorage.getItem("userId")
      );

      formData.append(
        "resume",
        resume
      );

      const response = await API.post(
        "/resumes/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data"
          }
        }
      );

      alert(response.data.message);

    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Upload Failed"
      );

    }

  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />

      <h1>Upload Resume</h1>

      <form onSubmit={handleUpload}>

        <input
          type="file"
          accept=".pdf"
          onChange={(e) =>
            setResume(e.target.files[0])
          }
        />

        <br /><br />

        <button type="submit">
          Upload Resume
        </button>

      </form>

    </div>
  );
}

export default UploadResume;