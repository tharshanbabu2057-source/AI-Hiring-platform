const Resume = require("../models/Resume");
const pdfParse = require("pdf-parse");
const fs = require("fs");

const uploadResume = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "No file received"
      });
    }

    const pdfBuffer = fs.readFileSync(req.file.path);

    const pdfData = await pdfParse(pdfBuffer);

    const resume = await Resume.create({
      userId: req.body.userId,
      filePath: req.file.path,
      resumeText: pdfData.text
    });

    res.status(201).json({
      message: "Resume Uploaded and Parsed",
      resume
    });

  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

const calculateMatchScore = (
  resumeText,
  requiredSkills
) => {

  let matched = 0;

  requiredSkills.forEach(skill => {
    if (
      resumeText
        .toLowerCase()
        .includes(skill.toLowerCase())
    ) {
      matched++;
    }
  });

  return Math.round(
    (matched / requiredSkills.length) * 100
  );
};

const skills = ["React", "Node.js", "MySQL"];

const score = calculateMatchScore(
  "I know React and MySQL",
  skills
);

console.log("Match Score:", score);

module.exports = {
  uploadResume
  
};