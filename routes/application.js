const express = require("express");
const prisma = require("../lib/prisma");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

/*
========================================
CANDIDATE APPLY FOR JOB
========================================
*/
router.post("/:jobId", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "candidate") {
      return res.status(403).json({ message: "Only candidates can apply" });
    }

    const jobId = parseInt(req.params.jobId);

    // Prevent duplicate applications
    const existingApplication = await prisma.application.findFirst({
      where: {
        userId: req.user.id,
        jobId
      }
    });

    if (existingApplication) {
      return res.status(400).json({ message: "Already applied to this job" });
    }

    // Fetch Resume
    const resume = await prisma.resume.findFirst({
      where: { userId: req.user.id }
    });

    if (!resume) {
      return res.status(400).json({ message: "Create resume first" });
    }

    // Fetch Job
    const job = await prisma.job.findUnique({
      where: { id: jobId }
    });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    /*
    ========================================
    INTELLIGENT MATCHING + EXPLANATION
    ========================================
    */

    let matchScore = 0;
    let analysis = {};

    // 1️⃣ Skill Matching (50 points)
    const jobSkills = job.requiredSkills
      .toLowerCase()
      .split(",")
      .map(skill => skill.trim());

    const resumeSkills = resume.skills.toLowerCase();

    let matchedSkills = 0;

    jobSkills.forEach(skill => {
      if (resumeSkills.includes(skill)) {
        matchedSkills++;
      }
    });

    const skillScore =
      jobSkills.length > 0
        ? (matchedSkills / jobSkills.length) * 50
        : 0;

    matchScore += skillScore;

    analysis.skills = `Matched ${matchedSkills} out of ${jobSkills.length} required skills`;

    // 2️⃣ Experience Matching (20 points)
    if (job.minExperienceYears === 0) {
      matchScore += 20;
      analysis.experience = "No minimum experience required";
    } else if (resume.experienceYears >= job.minExperienceYears) {
      matchScore += 20;
      analysis.experience = "Experience meets minimum requirement";
    } else {
      const experienceRatio =
        resume.experienceYears / job.minExperienceYears;
      matchScore += experienceRatio * 20;
      analysis.experience = "Experience below requirement";
    }

    // 3️⃣ Qualification Matching (15 points)
    if (
      resume.qualification
        .toLowerCase()
        .includes(job.requiredQualification.toLowerCase())
    ) {
      matchScore += 15;
      analysis.qualification = "Qualification matches job requirement";
    } else {
      analysis.qualification = "Qualification does not match";
    }

    // 4️⃣ Location Matching (15 points)
    if (resume.location.toLowerCase() === job.location.toLowerCase()) {
      matchScore += 15;
      analysis.location = "Location matches job";
    } else {
      analysis.location = "Location mismatch";
    }

    matchScore = Math.round(matchScore);

    /*
    ========================================
    AUTO STATUS DECISION
    ========================================
    */

    let status = "Applied";

    if (matchScore >= 70) {
      status = "Shortlisted";
    } else if (matchScore < 40) {
      status = "Rejected";
    }

    /*
    ========================================
    SAVE APPLICATION
    ========================================
    */

    const application = await prisma.application.create({
      data: {
        userId: req.user.id,
        jobId,
        status,
        matchScore
      }
    });

    res.status(201).json({
      message: "Application submitted",
      matchScore,
      status,
      analysis
    });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/*
========================================
HR VIEW APPLICANTS FOR A JOB
========================================
*/
router.get("/job/:jobId", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "hr") {
      return res.status(403).json({ message: "Only HR can view applicants" });
    }

    const jobId = parseInt(req.params.jobId);

    const applications = await prisma.application.findMany({
      where: { jobId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
            role: true
          }
        }
      },
      orderBy: {
        matchScore: "desc"
      }
    });

    res.json(applications);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
