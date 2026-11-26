const User = require('../models/User');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const fs = require('fs');
const path = require('path');
const { processResumeFileForUser } = require('../services/resumeSyncService');
const { buildUserResponse } = require('./userController');

/**
 * @desc    Upload resume, extract PDF text accurately, analyze & update profile
 * @route   POST /api/resume/upload
 * @access  Private
 */
const uploadResume = async (req, res, next) => {
  try {
    console.log('[RESUME] Upload received');
    if (!req.file) {
      res.status(400);
      throw new Error('Please upload a PDF file');
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      const uploadedTmp = path.join(__dirname, '..', 'uploads', 'resumes', req.file.filename);
      if (fs.existsSync(uploadedTmp)) fs.unlinkSync(uploadedTmp);
      res.status(404);
      throw new Error('User not found');
    }

    const newResumePath = path.join(__dirname, '..', 'uploads', 'resumes', req.file.filename);
    const previousFileName = user.resumeFileName;

    // Set file fields in memory and validate/parse BEFORE removing previous file or saving user.
    user.resumeUrl = `/uploads/resumes/${req.file.filename}`;
    user.resumeFileName = req.file.filename;
    user.resumeUploadedAt = new Date();

    let syncResult;
    try {
      syncResult = await processResumeFileForUser(user, newResumePath);
    } catch (parseErr) {
      // Remove unreadable/corrupt upload and keep user's previous state untouched.
      if (fs.existsSync(newResumePath)) fs.unlinkSync(newResumePath);
      res.status(400);
      throw parseErr;
    }

    if (previousFileName && previousFileName !== req.file.filename) {
      const oldFilePath = path.join(__dirname, '..', 'uploads', 'resumes', previousFileName);
      if (fs.existsSync(oldFilePath)) {
        fs.unlinkSync(oldFilePath);
      }
    }

    const { analysis, updatedUser, resumeDetectedInformation } = syncResult;

    res.status(200).json({
      success: true,
      message: 'Resume uploaded, parsed & profile synced successfully',
      user: buildUserResponse(updatedUser),
      analysis,
      resumeDetectedInformation,
      resume: {
        url: updatedUser.resumeUrl,
        fileName: updatedUser.resumeFileName,
        uploadedAt: updatedUser.resumeUploadedAt
      }
    });
  } catch (error) {
    console.error('[RESUME ERROR]', error.message);
    next(error);
  }
};

/**
 * @desc    Get resume details
 * @route   GET /api/resume
 * @access  Private
 */
const getResume = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    res.status(200).json({
      success: true,
      resume: {
        url: user.resumeUrl,
        fileName: user.resumeFileName,
        uploadedAt: user.resumeUploadedAt,
        status: user.resumeUploaded ? 'Resume Uploaded Successfully' : 'No Resume Uploaded'
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Delete current resume & clear non-manual resume-derived profile fields
 * @route   DELETE /api/resume
 * @access  Private
 */
const deleteResume = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    if (user.resumeFileName) {
      const filePath = path.join(__dirname, '..', 'uploads', 'resumes', user.resumeFileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }

    const editedFields = Array.isArray(user.manuallyEditedFields) ? user.manuallyEditedFields : [];
    if (!editedFields.includes('phone')) user.phone = '';
    if (!editedFields.includes('college')) user.college = '';
    if (!editedFields.includes('branch')) user.branch = '';
    if (!editedFields.includes('graduationYear')) user.graduationYear = null;
    if (!editedFields.includes('skills')) user.skills = [];
    if (!editedFields.includes('selectedRole')) user.selectedRole = 'Software Engineer';
    user.detectedRole = 'Software Engineer';

    user.resumeUrl = '';
    user.resumeFileName = '';
    user.resumeUploadedAt = null;
    user.resumeUploaded = false;

    await user.save();
    await ResumeAnalysis.findOneAndDelete({ userId: req.user._id });

    res.status(200).json({
      success: true,
      message: 'Resume deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  uploadResume,
  getResume,
  deleteResume
};
