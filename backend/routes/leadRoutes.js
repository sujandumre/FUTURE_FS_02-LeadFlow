
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  addLeadNote,
  updateFollowUp,
  createPublicLead,
} = require("../controllers/leadControllers");


router.post("/public", createPublicLead);


// All lead routes require admin authentication
router.use(protect);

// Create a lead
router.post("/", createLead);

// Get all leads
router.get("/", getAllLeads);

// Get a single lead
router.get("/:id", getLeadById);

// Update a lead
router.put("/:id", updateLead);

// Delete a lead
router.delete("/:id", deleteLead);

// Add notes
router.post("/:id/notes", addLeadNote);

// Schedule follow-up
router.patch("/:id/follow-up", updateFollowUp);



module.exports = router;
