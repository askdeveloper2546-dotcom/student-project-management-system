const express = require("express");
const router = express.Router();

const Project = require("../models/Project");


// CREATE PROJECT
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);

    const savedProject = await project.save();

    res.status(201).json(savedProject);

  } catch (error) {
    res.status(400).json({
      message: error.message
    });
  }
});


// GET ALL PROJECTS
router.get("/", async (req, res) => {

  try {

    const projects = await Project.find();

    res.json(projects);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});


// GET SINGLE PROJECT
router.get("/:id", async (req, res) => {

  try {

    const project =
      await Project.findById(req.params.id);

    res.json(project);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});


// UPDATE PROJECT
router.put("/:id", async (req, res) => {

  try {

    const updatedProject =
      await Project.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
      );

    res.json(updatedProject);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});


// DELETE PROJECT
router.delete("/:id", async (req, res) => {

  try {

    await Project.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Project Deleted Successfully"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });
  }
});

module.exports = router;