/**
 * Shared Resume Extraction, Analysis & User Profile Sync Service
 * Used by both uploadResume and analyzeResume so upload and re-analysis share
 * one consistent, zero-fabrication pipeline.
 */
const fs = require('fs');
const ResumeAnalysis = require('../models/ResumeAnalysis');
const { extractTextFromPdfBuffer } = require('../utils/pdfExtractor');
const { analyzeResumeWithGemini } = require('./geminiService');
const { isValidCandidateName } = require('../utils/candidateNameValidator');

/**
 * Parse a resume PDF from disk, run grounded analysis, persist ResumeAnalysis,
 * and synchronize non-manually-edited user profile columns cleanly.
 */
async function processResumeFileForUser(user, resumePath) {
  const dataBuffer = fs.readFileSync(resumePath);
  const resumeText = await extractTextFromPdfBuffer(dataBuffer);
  const analysisData = await analyzeResumeWithGemini(resumeText);

  const resumeScore = Number.isFinite(analysisData.resumeScore)
    ? Math.max(0, Math.min(100, Math.round(analysisData.resumeScore)))
    : 0;
  const atsScore = Number.isFinite(analysisData.atsScore)
    ? Math.max(0, Math.min(100, Math.round(analysisData.atsScore)))
    : resumeScore;

  const updateFields = {
    resumeScore,
    atsScore,
    summary: analysisData.summary || '',
    detectedSkills: Array.isArray(analysisData.skills) ? analysisData.skills : [],
    missingSkills: Array.isArray(analysisData.missingSkills) ? analysisData.missingSkills : [],
    strengths: Array.isArray(analysisData.strengths) ? analysisData.strengths : [],
    weaknesses: Array.isArray(analysisData.weaknesses) ? analysisData.weaknesses : [],
    experience: Array.isArray(analysisData.experience) ? analysisData.experience : [],
    education: Array.isArray(analysisData.education) ? analysisData.education : [],
    projects: Array.isArray(analysisData.projects) ? analysisData.projects : [],
    detectedRole: analysisData.detectedRole || 'Software Engineer',
    recommendedRoles: Array.isArray(analysisData.recommendedRoles) ? analysisData.recommendedRoles : [],
    analysisDate: new Date()
  };

  let analysis = await ResumeAnalysis.findOne({ userId: user._id });
  if (analysis) {
    Object.assign(analysis, updateFields);
    await analysis.save();
  } else {
    analysis = await ResumeAnalysis.create({
      userId: user._id,
      ...updateFields
    });
  }

  // Sync user profile fields strictly from newly parsed resume unless manually locked.
  const editedFields = Array.isArray(user.manuallyEditedFields) ? user.manuallyEditedFields : [];
  const existingName = user.fullName || '';
  const candidateName = analysisData.fullName ? analysisData.fullName.trim() : '';

  if (isValidCandidateName(candidateName)) {
    const hasProtectedExistingName = isValidCandidateName(existingName) && !user.isResumeDerivedName;
    if (!editedFields.includes('fullName') && !hasProtectedExistingName) {
      user.fullName = candidateName;
      user.isResumeDerivedName = true;
    }
  }

  if (!editedFields.includes('phone')) {
    user.phone = analysisData.phone || '';
  }
  if (!editedFields.includes('college')) {
    user.college = analysisData.college || '';
  }
  if (!editedFields.includes('branch')) {
    user.branch = analysisData.branch || '';
  }
  if (!editedFields.includes('graduationYear')) {
    user.graduationYear = analysisData.graduationYear ? (parseInt(analysisData.graduationYear, 10) || null) : null;
  }
  if (!editedFields.includes('skills')) {
    user.skills = Array.isArray(analysisData.skills) ? analysisData.skills : [];
  }

  user.detectedRole = updateFields.detectedRole;
  if (!editedFields.includes('selectedRole') && (!user.selectedRole || user.selectedRole === 'Software Engineer')) {
    user.selectedRole = updateFields.detectedRole;
  }
  user.resumeUploaded = true;

  const updatedUser = await user.save();

  // Strictly reflect what the current resume contains — never backfill stale user columns.
  const resumeDetectedInformation = {
    fullName: isValidCandidateName(candidateName) ? candidateName : '',
    phone: analysisData.phone || '',
    college: analysisData.college || '',
    branch: analysisData.branch || '',
    graduationYear: analysisData.graduationYear || null,
    skills: Array.isArray(analysisData.skills) ? analysisData.skills : [],
    detectedRole: updateFields.detectedRole
  };

  return {
    analysis,
    updatedUser,
    resumeDetectedInformation
  };
}

module.exports = {
  processResumeFileForUser
};
