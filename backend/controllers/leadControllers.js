
const Lead = require("../models/Lead");

// 1. Create Lead
const createLead = async (req, res) => {
  try {
    const { name, email, phone, source } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      source: source || "Website",
    });

    res.status(201).json({
      message: "Lead created successfully",
      lead,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to create lead",
      error: error.message,
    });
  }
};

// 2. Get All Leads
const getAllLeads = async (req, res) => {
  try {
    const { search, status } = req.query;

    const filter = {};

    if (status) {
      filter.status = status;
    }

    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: "i" } },
        { email: { $regex: search, $options: "i" } },
      ];
    }

    const leads = await Lead.find(filter).sort({
      createdAt: -1,
    });

    res.status(200).json({
      count: leads.length,
      leads,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch leads",
      error: error.message,
    });
  }
};

// 3. Get Single Lead
const getLeadById = async (req, res) => {
  try {
    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json(lead);
  } catch (error) {
    res.status(400).json({
      message: "Invalid lead ID",
    });
  }
};

// 4. Update Lead
const updateLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Lead updated successfully",
      lead,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update lead",
      error: error.message,
    });
  }
};

// 5. Delete Lead
const deleteLead = async (req, res) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Lead deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to delete lead",
      error: error.message,
    });
  }
};

// 6. Add Note
const addLeadNote = async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || !text.trim()) {
      return res.status(400).json({
        message: "Note text is required",
      });
    }

    const lead = await Lead.findById(req.params.id);

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    lead.notes.push({ text: text.trim() });

    await lead.save();

    res.status(200).json({
      message: "Note added successfully",
      lead,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add note",
      error: error.message,
    });
  }
};

// 7. Schedule Follow-up
const updateFollowUp = async (req, res) => {
  try {
    const { followUpDate } = req.body;

    if (!followUpDate || isNaN(Date.parse(followUpDate))) {
      return res.status(400).json({
        message: "A valid follow-up date is required",
      });
    }

    const lead = await Lead.findByIdAndUpdate(
      req.params.id,
      { followUpDate: new Date(followUpDate) },
      { new: true, runValidators: true }
    );

    if (!lead) {
      return res.status(404).json({
        message: "Lead not found",
      });
    }

    res.status(200).json({
      message: "Follow-up scheduled successfully",
      lead,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to schedule follow-up",
      error: error.message,
    });
  }
};


const createPublicLead = async (req, res) => {
  try {
    const { name, email, phone, message } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        message: "Name and email are required.",
      });
    }

    const lead = await Lead.create({
      name,
      email,
      phone,
      source: "Website",
      status: "New",
      notes: message?.trim()
        ? [{ text: `Website inquiry: ${message.trim()}` }]
        : [],
    });

    res.status(201).json({
      message: "Your message has been submitted successfully!",
      lead,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to submit your message.",
      error: error.message,
    });
  }
};

module.exports = {
  createLead,
  getAllLeads,
  getLeadById,
  updateLead,
  deleteLead,
  addLeadNote,
  updateFollowUp,
  createPublicLead,
};
