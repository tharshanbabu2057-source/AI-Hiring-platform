const express = require("express");
const router = express.Router();

const {
  createJob,
  getAllJobs,
  getJobById,
  closeJob,
  reopenJob,
} = require("../controllers/jobController");
const verifyToken = require("../middleware/authMiddleware");
router.post("/create", verifyToken, createJob);
router.get("/", getAllJobs);
router.get("/:id", getJobById);
router.put("/:id/close", verifyToken, closeJob);
router.put("/:id/reopen", verifyToken, reopenJob);

module.exports = router;
