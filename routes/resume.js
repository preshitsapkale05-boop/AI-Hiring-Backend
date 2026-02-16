const express = require("express");
const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// Create Resume
router.post("/", authMiddleware, async (req, res) => {
  try {
    const {
      qualification,
      experienceYears,
      skills,
      projects,
      certifications,
      location,
      expectedSalary,
      github,
      linkedin
    } = req.body;

    const resume = await prisma.resume.create({
      data: {
        qualification,
        experienceYears,
        skills,
        projects,
        certifications,
        location,
        expectedSalary,
        github,
        linkedin,
        userId: req.user.id
      }
    });

    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get My Resume
router.get("/", authMiddleware, async (req, res) => {
  try {
    const resume = await prisma.resume.findMany({
      where: { userId: req.user.id }
    });

    res.json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
