const { pool } = require('../config/database');
const User = require('../models/User');
const { isValidCandidateName } = require('../utils/candidateNameValidator');
const { isValidPhoneNumber } = require('../utils/resumeParser');

const AVAILABLE_ROLES = [
  'Software Engineer',
  'Frontend Developer',
  'Backend Developer',
  'Full Stack Developer',
  'MERN Stack Developer',
  'Python Developer',
  'Java Developer',
  'C++ Developer',
  'Data Analyst',
  'Data Scientist',
  'AI/ML Engineer',
  'DevOps Engineer',
  'Cloud Engineer',
  'Mobile Developer',
  'QA / Test Engineer',
  'Cybersecurity Engineer'
];

// Helper to build a full user response object
function buildUserResponse(user) {
  return {
    id: user._id,
    fullName: user.fullName,
    email: user.email,
    phone: user.phone,
    college: user.college,
    branch: user.branch,
    graduationYear: user.graduationYear,
    skills: user.skills,
    linkedin: user.linkedin,
    github: user.github,
    profileImage: user.profileImage,
    detectedRole: user.detectedRole || 'Software Engineer',
    selectedRole: user.selectedRole || user.detectedRole || 'Software Engineer',
    isResumeDerivedName: Boolean(user.isResumeDerivedName),
    manualProfileData: user.manualProfileData || {},
    manuallyEditedFields: user.manuallyEditedFields || [],
    dataSource: user.dataSource || 'resume',
    role: user.role,
    isVerified: user.isVerified,
    resumeUploaded: user.resumeUploaded,
    resumeUrl: user.resumeUrl,
    resumeFileName: user.resumeFileName,
    aptitudeCompleted: user.aptitudeCompleted,
    codingCompleted: user.codingCompleted,
    interviewCompleted: user.interviewCompleted,
  };
}

/**
 * @desc    Get user profile
 * @route   GET /api/user/me
 * @route   GET /api/user/profile
 * @access  Private
 */
const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      res.status(200).json({
        success: true,
        user: buildUserResponse(user),
      });
    } else {
      res.status(404);
      throw new Error('User not found');
    }
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get list of available career roles
 * @route   GET /api/user/roles
 * @access  Public
 */
const getAvailableRoles = async (req, res, next) => {
  try {
    res.status(200).json({
      success: true,
      roles: AVAILABLE_ROLES
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update selected career role
 * @route   PUT /api/user/role
 * @access  Private
 */
const updateUserRole = async (req, res, next) => {
  try {
    const { selectedRole } = req.body;
    if (!selectedRole || !AVAILABLE_ROLES.includes(selectedRole)) {
      res.status(400);
      throw new Error(`Invalid role. Available roles: ${AVAILABLE_ROLES.join(', ')}`);
    }

    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    user.selectedRole = selectedRole;
    const updatedUser = await user.save();
    console.log(`[USER ROLE] Updated selected_role for ${user.email} to: ${selectedRole}`);

    res.status(200).json({
      success: true,
      message: 'Selected role updated successfully',
      user: buildUserResponse(updatedUser)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Update user profile manually (Supports Sections 1-8)
 * @route   PUT /api/user/profile
 * @access  Private
 */
const updateUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const edited = new Set(Array.isArray(user.manuallyEditedFields) ? user.manuallyEditedFields : []);

    if (req.body.fullName && typeof req.body.fullName === 'string' && req.body.fullName.trim()) {
      const candidateName = req.body.fullName.trim();
      if (!isValidCandidateName(candidateName)) {
        res.status(400);
        throw new Error('Invalid candidate name. Name must contain valid alphabetic characters and cannot be an email, phone, URL, file name, or resume heading.');
      }
      user.fullName = candidateName;
      user.isResumeDerivedName = false;
      edited.add('fullName');
    }

    if (req.body.phone !== undefined) {
      user.phone = req.body.phone;
      edited.add('phone');
    }
    if (req.body.college !== undefined) {
      user.college = req.body.college;
      edited.add('college');
    }
    if (req.body.branch !== undefined) {
      user.branch = req.body.branch;
      edited.add('branch');
    }
    if (req.body.graduationYear !== undefined) {
      user.graduationYear = req.body.graduationYear ? parseInt(req.body.graduationYear, 10) : null;
      edited.add('graduationYear');
    }
    if (req.body.linkedin !== undefined) {
      user.linkedin = req.body.linkedin;
      edited.add('linkedin');
    }
    if (req.body.github !== undefined) {
      user.github = req.body.github;
      edited.add('github');
    }

    if (req.body.selectedRole && AVAILABLE_ROLES.includes(req.body.selectedRole)) {
      user.selectedRole = req.body.selectedRole;
      edited.add('selectedRole');
    }

    if (req.body.skills) {
      if (Array.isArray(req.body.skills)) {
        user.skills = req.body.skills;
      } else if (typeof req.body.skills === 'string') {
        user.skills = req.body.skills.split(',').map(skill => skill.trim()).filter(s => s);
      }
      edited.add('skills');
    }

    if (req.body.manualProfileData && typeof req.body.manualProfileData === 'object') {
      user.manualProfileData = {
        ...(user.manualProfileData || {}),
        ...req.body.manualProfileData
      };
    }

    user.manuallyEditedFields = Array.from(edited);
    user.dataSource = 'manual';

    const updatedUser = await user.save();
    console.log('[PROFILE MANUAL] Successfully saved manual profile to MySQL for candidate:', updatedUser.fullName);

    res.status(200).json({
      success: true,
      message: 'Manual profile saved successfully to MySQL',
      user: buildUserResponse(updatedUser),
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Apply Resume Detected Data to Candidate Profile
 * @route   POST /api/user/apply-resume-data
 * @access  Private
 */
const applyResumeData = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    const { fullName, phone, college, branch, graduationYear, skills, selectedRole } = req.body;
    const edited = new Set(Array.isArray(user.manuallyEditedFields) ? user.manuallyEditedFields : []);

    if (fullName && isValidCandidateName(fullName)) {
      user.fullName = fullName.trim();
      user.isResumeDerivedName = true;
      edited.delete('fullName');
    }
    if (phone !== undefined) {
      const cleanPhone = typeof phone === 'string' ? phone.trim() : '';
      user.phone = (cleanPhone && isValidPhoneNumber(cleanPhone, { hasExplicitLabel: true })) ? cleanPhone : '';
      edited.delete('phone');
    }
    if (college !== undefined) {
      user.college = typeof college === 'string' ? college.trim() : '';
      edited.delete('college');
    }
    if (branch !== undefined) {
      user.branch = typeof branch === 'string' ? branch.trim() : '';
      edited.delete('branch');
    }
    if (graduationYear !== undefined) {
      user.graduationYear = graduationYear ? (parseInt(graduationYear, 10) || null) : null;
      edited.delete('graduationYear');
    }
    if (skills !== undefined) {
      user.skills = Array.isArray(skills) ? skills : [];
      edited.delete('skills');
    }
    if (selectedRole && AVAILABLE_ROLES.includes(selectedRole)) {
      user.selectedRole = selectedRole;
      edited.delete('selectedRole');
    }

    user.manuallyEditedFields = Array.from(edited);
    user.dataSource = 'resume';
    const updatedUser = await user.save();

    res.status(200).json({
      success: true,
      message: 'Resume data applied to candidate profile successfully',
      user: buildUserResponse(updatedUser)
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Aggregate candidate progress metrics for bars & graphs portal
 * @route   GET /api/user/progress
 * @access  Private
 */
const getUserProgress = async (req, res, next) => {
  try {
    const userId = req.user._id;
    const user = await User.findById(userId);
    if (!user) {
      res.status(404);
      throw new Error('User not found');
    }

    // 1. Profile completion %
    const fieldsToCheck = ['phone', 'college', 'branch', 'graduationYear', 'skills', 'linkedin', 'github', 'resumeUploaded'];
    let completedFields = 0;
    for (const f of fieldsToCheck) {
      const val = user[f];
      if (Array.isArray(val) && val.length > 0) completedFields++;
      else if (typeof val === 'string' && val.trim() !== '') completedFields++;
      else if (typeof val === 'boolean' && val) completedFields++;
      else if (typeof val === 'number') completedFields++;
    }
    const profilePct = Math.round((completedFields / fieldsToCheck.length) * 100);

    // 2. Resume / ATS analysis
    const [resumeRows] = await pool.execute(
      'SELECT resume_score, ats_score, detected_skills, missing_skills, analysis_date FROM resume_analyses WHERE user_id = ? LIMIT 1',
      [userId]
    );
    const resumeRow = resumeRows[0] || null;
    const atsPct = resumeRow ? Math.min(100, Math.max(0, Number(resumeRow.ats_score || resumeRow.resume_score || 0))) : 0;
    const parseArr = (v) => {
      if (!v) return [];
      if (Array.isArray(v)) return v;
      try { return JSON.parse(v); } catch (e) { return []; }
    };
    const detectedSkills = resumeRow ? parseArr(resumeRow.detected_skills) : [];
    const missingSkills = resumeRow ? parseArr(resumeRow.missing_skills) : [];

    // 3. Aptitude result + wrong-question repeat queue by category
    const [aptRows] = await pool.execute(
      'SELECT score, total_questions, correct_answers, wrong_answers, percentage, status, completed_at FROM aptitude_results WHERE user_id = ? LIMIT 1',
      [userId]
    );
    const aptRow = aptRows[0] || null;
    const aptPct = aptRow ? Math.min(100, Math.max(0, Number(aptRow.percentage || 0))) : 0;

    const [wrongCatRows] = await pool.execute(
      `SELECT q.category, COUNT(*) AS cnt
       FROM aptitude_wrong_questions w
       INNER JOIN aptitude_questions q ON q.id = w.question_id
       WHERE w.user_id = ?
       GROUP BY q.category`,
      [userId]
    );
    const wrongByCategory = { Quantitative: 0, Logical: 0, Verbal: 0 };
    let pendingRepeatCount = 0;
    for (const r of wrongCatRows) {
      const cnt = Number(r.cnt) || 0;
      if (Object.prototype.hasOwnProperty.call(wrongByCategory, r.category)) {
        wrongByCategory[r.category] = cnt;
      }
      pendingRepeatCount += cnt;
    }

    // 4. Coding totals by difficulty + user's coding submissions
    const [codingTotalRows] = await pool.execute(
      'SELECT difficulty, COUNT(*) AS total FROM coding_questions GROUP BY difficulty'
    );
    const codingTotals = { Easy: 0, Medium: 0, Hard: 0 };
    for (const r of codingTotalRows) {
      if (Object.prototype.hasOwnProperty.call(codingTotals, r.difficulty)) {
        codingTotals[r.difficulty] = Number(r.total) || 0;
      }
    }

    const [codingUserRows] = await pool.execute(
      `SELECT c.question_id, c.score, c.status, c.passed_test_cases, c.total_test_cases, c.language, c.submitted_at,
              q.title, q.difficulty
       FROM coding_results c
       LEFT JOIN coding_questions q ON q.id = c.question_id
       WHERE c.user_id = ?
       ORDER BY c.submitted_at ASC, c.id ASC`,
      [userId]
    );

    const codingSolved = { Easy: 0, Medium: 0, Hard: 0 };
    const codingAttempted = { Easy: 0, Medium: 0, Hard: 0 };
    let codingScoreSum = 0;
    let totalPassedCount = 0;

    for (const r of codingUserRows) {
      const diff = Object.prototype.hasOwnProperty.call(codingAttempted, r.difficulty) ? r.difficulty : 'Medium';
      codingAttempted[diff]++;
      codingScoreSum += Number(r.score) || 0;
      if (r.status === 'PASS') {
        codingSolved[diff]++;
        totalPassedCount++;
      }
    }

    const codingAvgPct = codingUserRows.length > 0
      ? Math.min(100, Math.round(codingScoreSum / codingUserRows.length))
      : 0;

    // 5. Completed interview sessions
    const [intRows] = await pool.execute(
      `SELECT id, overall_score, category_scores, started_at, ended_at
       FROM interview_sessions
       WHERE user_id = ? AND status = 'COMPLETED'
       ORDER BY created_at ASC`,
      [userId]
    );

    const latestInterview = intRows.length > 0 ? intRows[intRows.length - 1] : null;
    const interviewPct = latestInterview ? Math.min(100, Math.max(0, Number(latestInterview.overall_score || 0))) : 0;
    let categoryScores = { technical: 0, communication: 0, problemSolving: 0, confidence: 0, relevance: 0 };
    if (latestInterview && latestInterview.category_scores) {
      const parsed = typeof latestInterview.category_scores === 'string'
        ? (() => { try { return JSON.parse(latestInterview.category_scores); } catch (e) { return {}; } })()
        : latestInterview.category_scores;
      categoryScores = {
        technical: Number(parsed.technical || 0),
        communication: Number(parsed.communication || 0),
        problemSolving: Number(parsed.problemSolving || 0),
        confidence: Number(parsed.confidence || 0),
        relevance: Number(parsed.relevance || 0)
      };
    }

    // 6. Stage bar series & chronological progress timeline
    const stageBars = [
      { key: 'profile', label: 'Profile', value: profilePct, completed: completedFields === fieldsToCheck.length },
      { key: 'ats', label: 'ATS Match', value: atsPct, completed: Boolean(resumeRow) },
      { key: 'aptitude', label: 'Aptitude', value: aptPct, completed: Boolean(aptRow) },
      { key: 'coding', label: 'Coding', value: codingAvgPct, completed: codingUserRows.length > 0 },
      { key: 'interview', label: 'Interview', value: interviewPct, completed: Boolean(latestInterview) }
    ];

    const overallReadiness = Math.round(
      stageBars.reduce((acc, s) => acc + s.value, 0) / stageBars.length
    );

    const timeline = [];
    if (resumeRow) {
      timeline.push({ label: 'ATS Scan', score: atsPct, type: 'resume', date: resumeRow.analysis_date });
    }
    if (aptRow) {
      timeline.push({ label: 'Aptitude', score: aptPct, type: 'aptitude', date: aptRow.completed_at });
    }
    codingUserRows.slice(-8).forEach((c, idx) => {
      timeline.push({
        label: c.title ? c.title.slice(0, 16) : `Code #${idx + 1}`,
        score: Math.min(100, Math.max(0, Number(c.score || 0))),
        type: 'coding',
        status: c.status,
        date: c.submitted_at
      });
    });
    intRows.forEach((s, idx) => {
      timeline.push({
        label: intRows.length > 1 ? `Interview #${idx + 1}` : 'AI Interview',
        score: Math.min(100, Math.max(0, Number(s.overall_score || 0))),
        type: 'interview',
        date: s.ended_at || s.started_at
      });
    });

    res.status(200).json({
      success: true,
      progress: {
        overallReadiness,
        stageBars,
        timeline,
        resume: {
          analyzed: Boolean(resumeRow),
          atsScore: atsPct,
          detectedSkillsCount: detectedSkills.length,
          missingSkillsCount: missingSkills.length
        },
        aptitude: {
          attempted: Boolean(aptRow),
          percentage: aptPct,
          score: aptRow ? Number(aptRow.score || 0) : 0,
          totalQuestions: aptRow ? Number(aptRow.total_questions || 15) : 15,
          correctAnswers: aptRow ? Number(aptRow.correct_answers || 0) : 0,
          wrongAnswers: aptRow ? Number(aptRow.wrong_answers || 0) : 0,
          status: aptRow ? aptRow.status : 'PENDING',
          pendingRepeatCount,
          wrongByCategory
        },
        coding: {
          attemptedTotal: codingUserRows.length,
          solvedTotal: totalPassedCount,
          averageScore: codingAvgPct,
          totalsByDifficulty: codingTotals,
          solvedByDifficulty: codingSolved,
          attemptedByDifficulty: codingAttempted
        },
        interview: {
          completedSessions: intRows.length,
          overallScore: interviewPct,
          categoryScores
        }
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserProfile,
  getAvailableRoles,
  updateUserRole,
  updateUserProfile,
  applyResumeData,
  getUserProgress,
  buildUserResponse,
  AVAILABLE_ROLES
};
