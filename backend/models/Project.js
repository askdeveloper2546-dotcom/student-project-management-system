const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  ProjectTitle: {
    type: String,
    required: true
  },

  Description: {
    type: String,
    required: true
  },

  TechnologyStack: {
    type: String,
    required: true
  },

  TeamMembers: {
    type: Number,
    required: true
  },

  Supervisor: {
    type: String,
    required: true
  },

  SubmissionDate: {
    type: Date,
    required: true
  }
});

module.exports = mongoose.model("Project", projectSchema);