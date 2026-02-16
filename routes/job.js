const express = require("express");
const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/*
========================================
HR CREATE JOB
========================================
*/
router.post("/", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "hr") {
      return res.status(403).json({ message: "Only HR can create jobs" });
    }

    const {
      title,
      domain,
      description,
      location,
      salary,
      requiredSkills,
      minExperienceYears,
      requiredQualification
    } = req.body;

    const job = await prisma.job.create({
      data: {
        title,
        domain,
        description,
        location,
        salary,
        requiredSkills,
        minExperienceYears,
        requiredQualification
      }
    });

    res.status(201).json(job);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/*
========================================
GET ALL JOBS
========================================
*/
router.get("/", async (req, res) => {
  try {
    const jobs = await prisma.job.findMany();
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
