const User = require('../models/User');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const fs = require('fs');
const path = require('path');
const { isValidCandidateName } = require('../utils/candidateNameValidator');
const { processResumeFileForUser } = require('../services/resumeSyncService');
const { buildUserResponse } = require('./userController');

/**
 * @desc    Generate/Regenerate Resume Analysis
 * @route   POST /api/resume/analyze
 * @access  Private
 */
const analyzeResume = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    if (!user.resumeFileName) {
      res.status(400);
      throw new Error('No resume found. Please upload a resume first.');
    }

    const resumePath = path.join(__dirname, '..', 'uploads', 'resumes', user.resumeFileName);
    if (!fs.existsSync(resumePath)) {
      res.status(404);
      throw new Error('Resume file is missing from server.');
    }

    let syncResult;
    try {
      syncResult = await processResumeFileForUser(user, resumePath);
    } catch (parseErr) {
      res.status(400);
      throw parseErr;
    }

    const { analysis, updatedUser, resumeDetectedInformation } = syncResult;

    res.status(200).json({
      success: true,
      message: 'Resume analyzed successfully',
      user: buildUserResponse(updatedUser),
      analysis,
      resumeDetectedInformation
    });
  } catch (error) {
    console.error('[RESUME ERROR]', error.message);
    next(error);
  }
};

/**
 * @desc    Get Resume Analysis
 * @route   GET /api/resume/analysis
 * @access  Private
 */
const getResumeAnalysis = async (req, res, next) => {
  try {
    const analysis = await ResumeAnalysis.findOne({ userId: req.user._id });
    if (!analysis) {
      return res.status(200).json({
        success: true,
        analysis: null
      });
    }
    res.status(200).json({
      success: true,
      analysis
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  analyzeResume,
  getResumeAnalysis,
  isValidCandidateName
};
