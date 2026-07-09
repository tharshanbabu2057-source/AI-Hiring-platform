import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd";

function KanbanBoard() {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    fetchApplications();
  }, []);

  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");

    if (role !== "recruiter") {
      alert("Access Denied");

      navigate("/jobs");
    }
  }, []);

  const fetchApplications = async () => {
    try {
      const response = await API.get("/applications");

      setApplications(response.data);
    } catch (error) {
      console.log(error);
    }
  };

  const updateStatus = async (applicationId, newStatus) => {
    try {
      await API.put(`/applications/${applicationId}/status`, {
        status: newStatus,
      });

      fetchApplications();
    } catch (error) {
      console.log(error);
    }
  };

  const onDragEnd = (result) => {
    if (!result.destination) return;

    const applicationId = result.draggableId;

    const newStatus = result.destination.droppableId;

    updateStatus(applicationId, newStatus);
  };

  const columns = [
    "Applied",
    "Shortlisted",
    "Interview",
    "Selected",
    "Rejected",
  ];

  return (
    <div style={{ padding: "20px" }}>
      <h1>Recruitment Pipeline</h1>

      <DragDropContext onDragEnd={onDragEnd}>
        <div
          style={{
            display: "flex",
            gap: "20px",
            alignItems: "flex-start",
          }}
        >
          {columns.map((status) => (
            <Droppable droppableId={status} key={status}>
              {(provided) => (
                <div
                  ref={provided.innerRef}
                  {...provided.droppableProps}
                  style={{
                    width: "280px",
                    minHeight: "650px",
                    padding: "15px",
                    borderRadius: "12px",
                    background: "#f8fafc",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
                  }}
                >
                  <h3
                    style={{
                      textAlign: "center",
                      color: "white",
                      padding: "12px",
                      borderRadius: "8px",
                      background:
                        status === "Applied"
                          ? "#3b82f6"
                          : status === "Shortlisted"
                            ? "#8b5cf6"
                            : status === "Interview"
                              ? "#f59e0b"
                              : status === "Selected"
                                ? "#10b981"
                                : "#ef4444",
                    }}
                  >
                    {status}
                  </h3>

                  {applications
                    .filter((app) => app.status === status)
                    .map((app, index) => (
                      <Draggable
                        key={app.id}
                        draggableId={String(app.id)}
                        index={index}
                      >
                        {(provided) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            style={{
                            padding: "17px",
                            margin:"15px",
borderRadius: "12px",
background: "white",
boxShadow: "0 2px 8px rgba(0, 0, 0, 0.3)",
cursor:"grab",

background: "white",
                              ...provided.draggableProps.style,
                            }}
                          >
                            <p>
                              <strong>Candidate:</strong>{" "}
                              <div
                                style={{
                                  background: "#2563eb",
                                  color: "white",
                                  display: "flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                  fontWeight: "bold",
                                  marginBottom: "10px",
                                }}
                              >
                                {app.candidateName}
                              </div>
                            </p>

                            <p>
                              <strong>Job:</strong> {app.jobTitle}
                            </p>

                            <span
                              style={{
                                background:
                                  app.matchScore >= 80
                                    ? "#dcfce7"
                                    : app.matchScore >= 50
                                      ? "#fef3c7"
                                      : "#fee2e2",
                                color:
                                  app.matchScore >= 80
                                    ? "#15803d"
                                    : app.matchScore >= 50
                                      ? "#b45309"
                                      : "#b91c1c",
                                padding: "5px 10px",
                                borderRadius: "20px",
                                fontWeight: "bold",
                              }}
                            >
                              {app.matchScore}% Match
                            </span>
                          </div>
                        )}
                      </Draggable>
                    ))}

                  {provided.placeholder}
                </div>
              )}
            </Droppable>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}

export default KanbanBoard;
