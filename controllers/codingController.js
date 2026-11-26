const CodingQuestion = require('../models/CodingQuestion');
const CodingResult = require('../models/CodingResult');
const User = require('../models/User');
const { executeCode } = require('../services/judge0Service');

function getRoleTag(role) {
  const roleTagMap = {
    'Software Engineer': 'dsa',
    'Frontend Developer': 'frontend',
    'Backend Developer': 'backend',
    'Full Stack Developer': 'fullstack',
    'MERN Stack Developer': 'fullstack',
    'Python Developer': 'backend',
    'Java Developer': 'backend',
    'C++ Developer': 'dsa',
    'Data Analyst': 'dsa',
    'Data Scientist': 'dsa',
    'AI/ML Engineer': 'dsa',
    'DevOps Engineer': 'backend',
    'Cloud Engineer': 'backend',
    'Mobile Developer': 'frontend',
    'QA / Test Engineer': 'dsa',
    'Cybersecurity Engineer': 'dsa'
  };
  return roleTagMap[role] || 'dsa';
}

function serializeSafeQuestion(q) {
  if (!q) return null;
  return {
    _id: q._id,
    id: q.id,
    sheetSr: q.sheetSr || null,
    title: q.title,
    description: q.description,
    difficulty: q.difficulty,
    category: q.category,
    subtopic: q.subtopic || '',
    sourceUrl: q.sourceUrl || '',
    role: q.role,
    tags: q.tags,
    topics: q.topics || q.tags,
    inputFormat: q.inputFormat,
    outputFormat: q.outputFormat,
    constraints: q.constraints,
    followUp: q.followUp,
    acceptanceRate: q.acceptanceRate || '78.5%',
    submissionsCount: q.submissionsCount || 1240,
    hints: q.hints || [],
    similarQuestions: q.similarQuestions || [],
    sampleInput: q.sampleInput,
    sampleOutput: q.sampleOutput,
    starterCode: q.starterCode,
    functionSignature: q.functionSignature || null,
    testCases: q.testCases
  };
}

/**
 * @desc    Start coding round with randomized progression questions from the DSA pool
 * @route   GET /api/coding/start
 * @access  Private
 */
const startRound = async (req, res, next) => {
  try {
    const selectedRole = req.user.selectedRole || req.user.detectedRole || 'Software Engineer';
    const roleTag = getRoleTag(selectedRole);
    const { topic = '', difficulty = '', count = 5 } = req.query;

    const allQuestions = await CodingQuestion.getProgressionQuestions(roleTag, req.user._id, {
      topic,
      difficulty,
      count
    });

    res.status(200).json({
      success: true,
      questions: allQuestions.filter(Boolean).map(serializeSafeQuestion),
      selectedRole,
      detectedRole: req.user.detectedRole || 'Software Engineer'
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Browse/search the full seeded DSA catalog by topic & difficulty
 * @route   GET /api/coding/catalog
 * @access  Private
 */
const getCatalog = async (req, res, next) => {
  try {
    const { topic = '', difficulty = '', search = '', page = 1, limit = 60 } = req.query;
    const catalog = await CodingQuestion.getCatalog({ topic, difficulty, search, page, limit });
    res.status(200).json({ success: true, ...catalog });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Load a single coding question cleanly for workspace practice
 * @route   GET /api/coding/question/:id
 * @access  Private
 */
const getQuestionById = async (req, res, next) => {
  try {
    const q = await CodingQuestion.findById(req.params.id);
    if (!q) {
      res.status(404);
      throw new Error('Question not found');
    }
    res.status(200).json({ success: true, question: serializeSafeQuestion(q) });
  } catch (error) {
    next(error);
  }
};

function normalizeOutput(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .map(line => line.trimEnd())
    .join('\n')
    .trim();
}

function tryJsonParse(s) {
  try { return { ok: true, val: JSON.parse(s) }; }
  catch (e) { return { ok: false, val: null }; }
}

function validateSemanticOutput(actualRaw, tcInput, expectedRaw, question) {
  const mode = (question && question.executionSpec && question.executionSpec.judgeMode) || 'exact';
  const outNorm = normalizeOutput(actualRaw);
  const expNorm = normalizeOutput(expectedRaw);

  if (outNorm === expNorm) return true;

  // Legacy Longest Common Prefix ("NONE" <-> "" / "\"\"")
  if (question && /longest\s+common\s+prefix/i.test(question.title)) {
    if ((outNorm === '' || outNorm === '""') && (expNorm === 'NONE' || expNorm === '""')) return true;
  }

  // Float comparison
  if (mode === 'float_tol' || (/^-?\d+(?:\.\d+)?$/.test(outNorm) && /^-?\d+(?:\.\d+)?$/.test(expNorm))) {
    const a = parseFloat(outNorm);
    const b = parseFloat(expNorm);
    if (Number.isFinite(a) && Number.isFinite(b) && Math.abs(a - b) <= 1e-4) return true;
  }

  // Quoted JSON string vs plain unquoted string
  const pjOut = tryJsonParse(outNorm);
  const pjExp = tryJsonParse(expNorm);
  if (pjOut.ok && typeof pjOut.val === 'string' && !pjExp.ok && pjOut.val === expNorm) return true;
  if (pjExp.ok && typeof pjExp.val === 'string' && !pjOut.ok && outNorm === pjExp.val) return true;

  // JSON array / nested structures canonical check + judge modes
  if (pjOut.ok && pjExp.ok) {
    if (JSON.stringify(pjOut.val) === JSON.stringify(pjExp.val)) return true;

    if (mode === 'unordered_array' && Array.isArray(pjOut.val) && Array.isArray(pjExp.val)) {
      const sA = [...pjOut.val].map(x => JSON.stringify(x)).sort();
      const sB = [...pjExp.val].map(x => JSON.stringify(x)).sort();
      return JSON.stringify(sA) === JSON.stringify(sB);
    }

    if (mode === 'unordered_nested' && Array.isArray(pjOut.val) && Array.isArray(pjExp.val)) {
      const normNested = (arr) => arr.map(row =>
        Array.isArray(row) ? JSON.stringify([...row].map(x => JSON.stringify(x)).sort()) : JSON.stringify(row)
      ).sort();
      return JSON.stringify(normNested(pjOut.val)) === JSON.stringify(normNested(pjExp.val));
    }

    if (mode === 'unordered_outer' && Array.isArray(pjOut.val) && Array.isArray(pjExp.val)) {
      const normOuter = (arr) => arr.map(x => JSON.stringify(x)).sort();
      return JSON.stringify(normOuter(pjOut.val)) === JSON.stringify(normOuter(pjExp.val));
    }

    if (mode === 'peak_index' && typeof pjOut.val === 'number') {
      const lines = String(tcInput || '').split(/\r?\n/).filter(Boolean);
      const arr = tryJsonParse(lines[0]).val;
      const idx = pjOut.val;
      if (Array.isArray(arr) && idx >= 0 && idx < arr.length) {
        const leftOk = idx === 0 || arr[idx] > arr[idx - 1];
        const rightOk = idx === arr.length - 1 || arr[idx] > arr[idx + 1];
        return leftOk && rightOk;
      }
    }

    if (mode === 'topo_order' && Array.isArray(pjOut.val) && Array.isArray(pjExp.val)) {
      if (pjOut.val.length !== pjExp.val.length) return false;
      const lines = String(tcInput || '').split(/\r?\n/).filter(Boolean);
      const n = tryJsonParse(lines[0]).val;
      const edges = tryJsonParse(lines[1]).val;
      if (typeof n === 'number' && Array.isArray(edges)) {
        const pos = new Map();
        pjOut.val.forEach((v, i) => pos.set(v, i));
        if (pos.size !== n) return false;
        return edges.every(([u, v]) => pos.has(u) && pos.has(v) && pos.get(u) < pos.get(v));
      }
    }
  }

  // Space-separated fallback for legacy `[0, 1]` <-> `"0 1"`
  if (pjOut.ok && Array.isArray(pjOut.val) && pjOut.val.map(String).join(' ') === expNorm) {
    return true;
  }

  return false;
}

/**
 * @desc    Run code against sample or custom testcases
 * @route   POST /api/coding/run
 * @access  Private
 */
const runCode = async (req, res, next) => {
  try {
    const { questionId, language, code, input, expectedOutput, testCases: reqTestCases } = req.body;
    if (!language || !code) {
      res.status(400);
      throw new Error('Language and code are required');
    }

    let publicCases = [];
    let question = null;

    if (questionId) {
      question = await CodingQuestion.findById(questionId);
    }

    if (reqTestCases && Array.isArray(reqTestCases) && reqTestCases.length > 0) {
      publicCases = reqTestCases;
    } else if (question && question.testCases && question.testCases.length > 0) {
      publicCases = question.testCases;
    } else {
      const sampleInput = input || (question ? question.sampleInput : '');
      const expected = expectedOutput || (question ? question.sampleOutput : '');
      publicCases = [{ input: sampleInput, output: expected }];
    }

    let passedCount = 0;
    const testCaseResults = [];
    let isCompileError = false;
    let overallStatus = 'Accepted';
    let compileErrorOutput = null;
    let totalRuntimeMs = 0;

    for (let i = 0; i < publicCases.length; i++) {
      const tc = publicCases[i];
      const tcInput = tc.input !== undefined ? tc.input : '';
      const tcOutput = tc.output !== undefined ? tc.output : (tc.expectedOutput || '');

      if (isCompileError) {
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tcInput,
          yourOutput: null,
          debugStdout: '',
          expectedOutput: tcOutput,
          status: 'Compilation Error',
          compileOutput: compileErrorOutput,
          runtimeMs: 0
        });
        continue;
      }

      const result = await executeCode(language, code, tcInput, {
        questionTitle: question ? question.title : '',
        executionSpec: question ? question.executionSpec : null
      });
      totalRuntimeMs += Number(result.runtimeMs) || 0;

      if (result.status === 'Compilation Error' || result.compile_output) {
        isCompileError = true;
        overallStatus = 'Compilation Error';
        compileErrorOutput = result.compile_output || result.stderr;
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tcInput,
          yourOutput: null,
          debugStdout: '',
          expectedOutput: tcOutput,
          status: 'Compilation Error',
          compileOutput: compileErrorOutput,
          runtimeMs: 0
        });
      } else if (result.status === 'Runtime Error') {
        if (overallStatus !== 'Compilation Error') overallStatus = 'Runtime Error';
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tcInput,
          yourOutput: result.stdout || '',
          debugStdout: result.debugStdout || '',
          expectedOutput: tcOutput,
          status: 'Runtime Error',
          stderr: result.stderr,
          runtimeMs: result.runtimeMs || 0
        });
      } else if (result.status === 'Time Limit Exceeded') {
        if (overallStatus !== 'Compilation Error') overallStatus = 'Time Limit Exceeded';
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tcInput,
          yourOutput: null,
          debugStdout: result.debugStdout || '',
          expectedOutput: tcOutput,
          status: 'Time Limit Exceeded',
          stderr: result.stderr,
          runtimeMs: result.runtimeMs || 0
        });
      } else {
        const isCustomUnchecked = Boolean(tc.isCustom && normalizeOutput(tcOutput) === '');
        const isPassed = isCustomUnchecked || validateSemanticOutput(result.stdout, tcInput, tcOutput, question);
        if (isPassed) passedCount++;
        else if (overallStatus === 'Accepted') overallStatus = 'Wrong Answer';

        testCaseResults.push({
          testCaseNum: i + 1,
          passed: isPassed,
          isCustom: Boolean(tc.isCustom),
          input: tcInput,
          yourOutput: result.stdout || '',
          debugStdout: result.debugStdout || '',
          expectedOutput: tcOutput,
          status: isCustomUnchecked ? 'Executed' : (isPassed ? 'Accepted' : 'Wrong Answer'),
          runtimeMs: result.runtimeMs || 0
        });
      }
    }

    const firstResult = testCaseResults[0] || {};
    const avgRuntimeMs = publicCases.length > 0 ? Math.round(totalRuntimeMs / publicCases.length) : 0;

    res.status(200).json({
      success: true,
      status: overallStatus,
      passed: passedCount === publicCases.length && !isCompileError,
      passedTestCases: passedCount,
      totalTestCases: publicCases.length,
      runtimeMs: avgRuntimeMs,
      testCases: testCaseResults,
      input: firstResult.input || '',
      yourOutput: firstResult.yourOutput || '',
      debugStdout: firstResult.debugStdout || '',
      expectedOutput: firstResult.expectedOutput || '',
      compileOutput: compileErrorOutput,
      stderr: firstResult.stderr || null
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Submit code against public + hidden testcases
 * @route   POST /api/coding/submit
 * @access  Private
 */
const submitCode = async (req, res, next) => {
  try {
    const { questionId, language, code } = req.body;

    const question = await CodingQuestion.findById(questionId);
    if (!question) {
      res.status(404);
      throw new Error('Question not found');
    }

    const allTestCases = [...(question.testCases || []), ...(question.hiddenTestCases || [])];
    let passedCount = 0;
    const testCaseResults = [];
    let isCompileError = false;
    let totalRuntimeMs = 0;

    for (let i = 0; i < allTestCases.length; i++) {
      const tc = allTestCases[i];
      const tcExpected = tc.output !== undefined ? tc.output : (tc.expectedOutput || '');
      if (isCompileError) {
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tc.input,
          yourOutput: null,
          debugStdout: '',
          expectedOutput: tcExpected,
          status: 'Compilation Error',
          compileOutput: 'Compilation skipped due to prior syntax error.',
          runtimeMs: 0
        });
        continue;
      }

      const result = await executeCode(language, code, tc.input, {
        questionTitle: question.title,
        executionSpec: question.executionSpec
      });
      totalRuntimeMs += Number(result.runtimeMs) || 0;

      if (result.status === 'Compilation Error' || result.compile_output) {
        isCompileError = true;
        testCaseResults.push({
          testCaseNum: i + 1,
          passed: false,
          input: tc.input,
          yourOutput: null,
          debugStdout: '',
          expectedOutput: tcExpected,
          status: 'Compilation Error',
          compileOutput: result.compile_output || result.stderr,
          runtimeMs: 0
        });
      } else {
        const isPassed = (result.status === 'Accepted' && validateSemanticOutput(result.stdout, tc.input, tcExpected, question));
        if (isPassed) passedCount++;

        let tcStatus = result.status;
        if (tcStatus === 'Accepted' && !isPassed) tcStatus = 'Wrong Answer';
        else if (isPassed) tcStatus = 'Accepted';

        testCaseResults.push({
          testCaseNum: i + 1,
          passed: isPassed,
          input: tc.input,
          yourOutput: result.stdout || '',
          debugStdout: result.debugStdout || '',
          expectedOutput: tcExpected,
          status: tcStatus,
          compileOutput: result.compile_output || null,
          stderr: result.stderr || null,
          runtimeMs: result.runtimeMs || 0
        });
      }
    }

    const total = allTestCases.length;
    const score = total > 0 ? Math.round((passedCount / total) * 100) : 0;
    const overallStatus = isCompileError ? 'Compilation Error' : (score >= 70 ? 'PASS' : 'FAIL');
    const avgRuntimeMs = total > 0 ? Math.round(totalRuntimeMs / total) : 0;
    const executionTimeStr = `${avgRuntimeMs} ms`;

    let resultRecord = await CodingResult.findOne({ userId: req.user._id, questionId });
    if (resultRecord) {
      resultRecord.language = language;
      resultRecord.submittedCode = code;
      resultRecord.passedTestCases = passedCount;
      resultRecord.totalTestCases = total;
      resultRecord.score = score;
      resultRecord.status = overallStatus;
      resultRecord.executionTime = executionTimeStr;
      resultRecord.submittedAt = new Date();
      await resultRecord.save();
    } else {
      resultRecord = await CodingResult.create({
        userId: req.user._id,
        questionId,
        language,
        submittedCode: code,
        passedTestCases: passedCount,
        totalTestCases: total,
        score,
        status: overallStatus,
        executionTime: executionTimeStr
      });
    }

    const user = await User.findById(req.user._id);
    if (user) {
      user.codingCompleted = true;
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'Code submitted successfully',
      result: {
        _id: resultRecord._id,
        questionId,
        language,
        status: isCompileError ? 'Compilation Error' : (passedCount === total ? 'Accepted' : 'Wrong Answer'),
        passedTestCases: passedCount,
        totalTestCases: total,
        score,
        runtimeMs: avgRuntimeMs,
        executionTime: executionTimeStr,
        submittedAt: resultRecord.submittedAt,
        testCases: testCaseResults
      }
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get user's coding test results
 * @route   GET /api/coding/result
 * @access  Private
 */
const getResult = async (req, res, next) => {
  try {
    const results = await CodingResult.find({ userId: req.user._id });
    res.status(200).json({ success: true, results });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  startRound,
  getCatalog,
  getQuestionById,
  runCode,
  submitCode,
  getResult
};
