const User = require("../models/User");

const Application = require("../models/Application");
const Resume = require("../models/Resume");
const Job = require("../models/Job");

const applyJob = async (req, res) => {
  try {
    const { userId, jobId } = req.body;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (user.role !== "candidate") {
      return res.status(403).json({
        message: "Only candidates can apply",
      });
    }

    const resume = await Resume.findOne({
      where: { userId },
      order: [["id", "DESC"]],
    });

    const job = await Job.findByPk(jobId);

    if (!resume || !job) {
      return res.status(404).json({
        message: "Resume or Job not found",
      });
    }

    const existingApplication = await Application.findOne({
      where: {
        userId,
        jobId,
      },
    });

    if (existingApplication) {
      return res.status(400).json({
        message: "You have already applied for this job",
      });
    }

    const requiredSkills = job.skills.split(",");

    let matched = 0;

    requiredSkills.forEach((skill) => {
      if (
        resume.resumeText.toLowerCase().includes(skill.trim().toLowerCase())
      ) {
        matched++;
      }
    });

    const matchScore = Math.round((matched / requiredSkills.length) * 100);

    const application = await Application.create({
      userId,
      jobId,
      matchScore,
    });

    res.status(201).json({
      message: "Applied Successfully",
      matchScore,
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getAllApplications = async (req, res) => {
  try {
    const applications = await Application.findAll({
      order: [["matchScore", "DESC"]],
    });

    const enrichedApplications = await Promise.all(
      applications.map(async (app) => {
        const user = await User.findByPk(app.userId);

        const job = await Job.findByPk(app.jobId);

        return {
          id: app.id,

          candidateName: user ? user.name : "Unknown",

          jobTitle: job ? job.title : "Unknown",

          company: job ? job.company : "Unknown",

          matchScore: app.matchScore,

          status: app.status,

          userId: app.userId,

          jobId: app.jobId,
        };
      }),
    );

    res.json(enrichedApplications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const updateApplicationStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findByPk(id);

    if (!application) {
      return res.status(404).json({
        message: "Application not found",
      });
    }

    application.status = status;

    await application.save();

    res.json({
      message: "Status Updated",
      application,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getUserApplications = async (req, res) => {
  try {
    const { userId } = req.params;

    const applications = await Application.findAll({
      where: { userId },
    });

    const enrichedApplications = await Promise.all(
      applications.map(async (app) => {
        const job = await Job.findByPk(app.jobId);

        return {
          id: app.id,

          jobTitle: job ? job.title : "Unknown",

          company: job ? job.company : "Unknown",

          matchScore: app.matchScore,

          status: app.status,
        };
      }),
    );

    res.json(enrichedApplications);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  applyJob,
  getAllApplications,
  updateApplicationStatus,
  getUserApplications  
};
