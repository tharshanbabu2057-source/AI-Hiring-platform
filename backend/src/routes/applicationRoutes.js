const express = require("express");
const router = express.Router();

const {
  applyJob,
  getAllApplications,
  updateApplicationStatus , 
  getUserApplications
} = require("../controllers/applicationController");

router.post("/apply", applyJob);

router.get("/", getAllApplications);

router.put(
  "/:id/status",
  updateApplicationStatus
);
router.get(
  "/user/:userId",
  getUserApplications
);
module.exports = router;