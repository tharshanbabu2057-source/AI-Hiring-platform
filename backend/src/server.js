const cors = require("cors");
const express = require("express");
const sequelize = require("./config/db");
require("dotenv").config();




const app = express();
app.use(cors());


app.use(express.json());

sequelize.authenticate()
  .then(() => {
    console.log("Database Connected");
  })
  .catch((err) => {
    console.log(err);
  });

app.get("/", (req, res) => {
  res.send("AI Hiring Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

const User = require("./models/User");

sequelize.sync()
  .then(() => {
    console.log("Tables Created");
  })
  .catch(err => console.log(err));

const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
const Job = require("./models/Job");

const jobRoutes = require("./routes/jobRoutes");
app.use("/api/jobs", jobRoutes);
const Application = require("./models/Application");
sequelize.sync()
const applicationRoutes = require("./routes/applicationRoutes");

app.use("/api/applications", applicationRoutes);
const Resume = require("./models/Resume");

const resumeRoutes = require("./routes/resumeRoutes");
app.use("/api/resumes", resumeRoutes);