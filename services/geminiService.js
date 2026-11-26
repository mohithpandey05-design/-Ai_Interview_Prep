const { GoogleGenerativeAI } = require('@google/generative-ai');

/**
 * Safely parse JSON from Gemini response text.
 * Handles markdown code fences, leading/trailing whitespace, etc.
 */
function safeParseJSON(text) {
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*\n?/i, '');
  cleaned = cleaned.replace(/\n?\s*```\s*$/i, '');
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    const jsonMatch = cleaned.match(/[\[{][\s\S]*[\]}]/);
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0]);
      } catch (e2) {
        throw new Error('Failed to parse AI response as JSON: ' + e2.message);
      }
    }
    throw new Error('No valid JSON found in AI response');
  }
}

/**
 * Get a configured Gemini model instance
 */
function getModel(modelName = process.env.GEMINI_MODEL || 'gemini-2.0-flash') {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY is not defined in environment variables');
  }
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  return genAI.getGenerativeModel({ model: modelName });
}

// ========================
// RESUME ANALYSIS
// ========================
const { isValidCandidateName } = require('../utils/candidateNameValidator');
const {
  verifyPhoneInText,
  splitResumeSections,
  buildLocalAnalysis
} = require('../utils/resumeParser');

function hasMeaningfulOverlap(candidateStr, sourceText) {
  if (!candidateStr || !sourceText) return false;
  const sourceLower = sourceText.toLowerCase();
  const stop = new Set(['and', 'the', 'for', 'with', 'of', 'in', 'university', 'college', 'institute', 'school', 'engineering', 'technology', 'science']);
  const tokens = candidateStr.toLowerCase().split(/[^a-z0-9]+/).filter(t => t.length >= 3 && !stop.has(t));
  if (tokens.length === 0) return sourceLower.includes(candidateStr.toLowerCase().trim());
  return tokens.some(t => sourceLower.includes(t));
}

function normalizeScore(rawVal, fallbackVal) {
  const num = Number(rawVal);
  if (Number.isFinite(num) && rawVal !== '' && rawVal !== null && rawVal !== undefined) {
    return Math.max(0, Math.min(100, Math.round(num)));
  }
  return fallbackVal;
}

/**
 * Ground AI output against extracted resume text so no hallucinated phone numbers,
 * colleges, graduation years, names, or fake scores ever leak through.
 */
function normalizeResumeData(parsed, resumeText = '', localOverride = null) {
  const data = parsed || {};
  const local = localOverride || buildLocalAnalysis(resumeText);
  const sections = splitResumeSections(resumeText);

  // 1. Phone: accept AI phone only if valid AND verified in scrubbed resumeText; else use local ('' if absent).
  const rawPhone = String(data.phone || data.phoneNumber || data.mobile || data.candidatePhone || '').trim();
  const phone = rawPhone
    ? (verifyPhoneInText(rawPhone, resumeText) || local.phone)
    : local.phone;

  // 2. College: validate against actual resume text (never trust hardcoded/hallucinated colleges).
  const rawCollege = String(data.college || data.university || data.institution || data.candidateCollege || '').trim();
  const isDummyCollege = !rawCollege || /^(?:college|university|university name|n\/a|none|not specified|unknown)$/i.test(rawCollege);
  const college = (!isDummyCollege && (!resumeText || hasMeaningfulOverlap(rawCollege, resumeText)))
    ? rawCollege
    : local.college;

  // 3. Branch: verify it is grounded inside Education lines or resume text, else local.branch ('' if unstated).
  const rawBranch = String(data.branch || data.department || data.specialization || data.major || data.candidateBranch || '').trim();
  const edContext = (sections.education || []).join(' ') || resumeText;
  const isDummyBranch = !rawBranch || /^(?:branch|major|n\/a|none|not specified|unknown)$/i.test(rawBranch);
  const branch = (!isDummyBranch && (!resumeText || hasMeaningfulOverlap(rawBranch, edContext)))
    ? rawBranch
    : local.branch;

  // 4. Graduation Year: strictly require the 4-digit year to appear explicitly in Education text (not "Present").
  let gradYear = data.graduationYear || data.graduation_year || data.gradYear || data.candidateGraduationYear || null;
  const parsedYr = gradYear ? parseInt(gradYear, 10) : null;
  if (parsedYr && parsedYr >= 1995 && parsedYr <= 2035 && (!resumeText || edContext.includes(String(parsedYr)))) {
    gradYear = local.graduationYear === null && /\b\d{4}\s*[–—-]\s*(?:present|current|ongoing|pursuing)\b/i.test(edContext)
      ? null
      : parsedYr;
  } else {
    gradYear = local.graduationYear;
  }

  // 5. Full Name: validate format + token presence in resume header/text.
  const rawName = String(data.fullName || data.name || data.candidateName || '').trim();
  const fullName = (isValidCandidateName(rawName) && (!resumeText || hasMeaningfulOverlap(rawName, resumeText)))
    ? rawName
    : local.fullName;

  // 6. Skills: merge grounded AI skills (explicitly present in resumeText) with deterministic skills.
  let aiSkills = data.skills || data.detectedSkills || [];
  if (!Array.isArray(aiSkills)) {
    aiSkills = typeof aiSkills === 'string' ? aiSkills.split(',').map(s => s.trim()) : [];
  }
  const lowerText = resumeText.toLowerCase();
  const groundedAiSkills = aiSkills
    .map(s => String(s || '').trim())
    .filter(Boolean)
    .filter(s => !resumeText || lowerText.includes(s.toLowerCase()));

  const mergedSkills = [];
  const seenSkills = new Set();
  for (const s of [...local.skills, ...groundedAiSkills]) {
    const key = s.toLowerCase();
    if (!seenSkills.has(key)) {
      seenSkills.add(key);
      mergedSkills.push(s);
    }
  }

  const cleanList = (val, fallbackList) => {
    if (Array.isArray(val) && val.length > 0) return val.map(x => String(x || '').trim()).filter(Boolean);
    return fallbackList;
  };

  const resumeScore = normalizeScore(data.resumeScore, local.resumeScore);
  const atsScore = normalizeScore(data.atsScore, resumeScore);

  return {
    fullName: fullName || '',
    email: '',
    phone: phone || '',
    college: college || '',
    branch: branch || '',
    graduationYear: gradYear || null,
    skills: mergedSkills,
    education: cleanList(data.education, local.education),
    experience: Array.isArray(data.experience) ? data.experience.map(x => String(x || '').trim()).filter(Boolean) : local.experience,
    projects: cleanList(data.projects, local.projects),
    detectedRole: data.detectedRole && String(data.detectedRole).trim() ? String(data.detectedRole).trim() : local.detectedRole,
    resumeScore,
    atsScore,
    strengths: cleanList(data.strengths, local.strengths),
    weaknesses: cleanList(data.weaknesses, local.weaknesses),
    missingSkills: Array.isArray(data.missingSkills) ? data.missingSkills.map(x => String(x || '').trim()).filter(Boolean) : local.missingSkills,
    recommendedRoles: cleanList(data.recommendedRoles, local.recommendedRoles),
    summary: data.summary && String(data.summary).trim() ? String(data.summary).trim() : local.summary
  };
}

const analyzeResumeWithGemini = async (resumeText) => {
  const localAnalysis = buildLocalAnalysis(resumeText);
  const apiKey = process.env.GEMINI_API_KEY;
  const isPlaceholder = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  if (!isPlaceholder) {
    const prompt = `
You are an expert technical recruiter and ATS resume analyzer.
Extract ONLY facts explicitly written in the Resume Text below into a STRICT JSON object with NO markdown formatting.

CRITICAL ACCURACY RULES:
- NEVER invent, guess, infer, or use placeholder values for missing fields.
- If phone is NOT explicitly written in the resume, set "phone": "". NEVER extract numbers from LinkedIn/GitHub URLs, dates, roll numbers, PIN codes, or certificate IDs.
- If college, branch, or graduationYear is NOT explicitly stated in Education, set "" (or null for graduationYear). If the degree period says "Present" without an expected graduation year, set "graduationYear": null.
- Only include skills actually written in the resume. Do not include "C" unless standalone C programming language is listed.
- Base resumeScore and atsScore honestly on completeness, impact metrics, and structure (0-100).

Schema:
{
  "fullName": "<Candidate Full Name strictly from header or ''>",
  "phone": "<Phone number explicitly written in resume or ''>",
  "college": "<Highest degree college/university name or ''>",
  "branch": "<Degree branch/specialization explicitly stated or ''>",
  "graduationYear": <Explicit graduation year integer or null>,
  "skills": ["Exact technical skills written in resume"],
  "experience": ["Real experience/internship entries from resume"],
  "education": ["Real education entries from resume"],
  "projects": ["Real project entries from resume"],
  "detectedRole": "<Full Stack Developer | Backend Developer | Frontend Developer | Python Developer | Java Developer | AI/ML Engineer | Data Scientist | DevOps Engineer | Software Engineer>",
  "resumeScore": <number 0-100>,
  "atsScore": <number 0-100>,
  "strengths": ["Evidence-based strength 1"],
  "weaknesses": ["Actionable gap 1"],
  "missingSkills": ["Role-relevant skill missing from resume"],
  "recommendedRoles": ["Role 1", "Role 2"],
  "summary": "<2-3 sentence summary strictly grounded in resume text>"
}

Resume Text:
${resumeText}
`;

    const candidateModels = [...new Set([
      process.env.GEMINI_MODEL || 'gemini-2.0-flash',
      'gemini-2.5-flash',
      'gemini-1.5-flash'
    ])];

    for (const modelName of candidateModels) {
      try {
        const model = getModel(modelName);
        const result = await model.generateContent(prompt);
        const text = (await result.response).text();
        const rawParsed = safeParseJSON(text);
        return normalizeResumeData(rawParsed, resumeText, localAnalysis);
      } catch (error) {
        console.warn(`⚠️ Gemini API call failed (${modelName}) for resume analysis:`, error.message);
      }
    }
  }

  return localAnalysis;
};

// ========================
// VIDEO INTERVIEW QUESTIONS (Structured, Upfront Generation)
// ========================
/*
  The fixed shape of a video interview. Every session asks these seven things
  in this order, so a report is comparable between candidates. Timings are the
  per-question preparation window and answer limit, in seconds — the interview
  UI counts down against these exact values.
*/
const QUESTION_PLAN = [
  { slot: 'self_introduction', category: 'Introduction', difficulty: 'Easy',   prepTime: 20, answerTime: 90,  intent: 'Tell me about yourself — background, education and what you are working towards.' },
  { slot: 'role_motivation',   category: 'Introduction', difficulty: 'Easy',   prepTime: 20, answerTime: 90,  intent: 'Why are you interested in this specific role?' },
  { slot: 'skill_breadth',     category: 'Technical',    difficulty: 'Medium', prepTime: 30, answerTime: 120, intent: 'What technical skills do you have, and how confident are you in each?', allowFollowUp: true },
  { slot: 'role_technical',    category: 'Technical',    difficulty: 'Hard',   prepTime: 30, answerTime: 150, intent: 'A role-specific technical question that tests real depth in the required skills.', allowFollowUp: true },
  { slot: 'project_deep_dive', category: 'Project',      difficulty: 'Medium', prepTime: 30, answerTime: 150, intent: 'Describe one of your projects — the problem, your approach, the stack and the outcome.', allowFollowUp: true },
  { slot: 'challenge',         category: 'Behavioral',   difficulty: 'Hard',   prepTime: 30, answerTime: 150, intent: 'A challenge or setback you faced and how you solved it.', allowFollowUp: true },
  { slot: 'closing',           category: 'Closing',      difficulty: 'Easy',   prepTime: 20, answerTime: 90,  intent: 'Why should we select you for this role?' }
];

const generateVideoInterviewQuestions = async (context) => {
  const apiKey = process.env.GEMINI_API_KEY;
  const isPlaceholder = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  const role = context.selectedRole || context.detectedRole || 'Software Engineer';
  const skills = context.detectedSkills || context.skills || [];
  const requiredSkills = context.requiredSkills || [];
  const projects = context.projects || [];
  const experience = context.experience || [];
  const jobDescription = context.jobDescription || '';

  // Timings and categories always come from the plan, never from the model, so
  // the countdowns stay sane no matter what the model returns.
  const applyPlan = (items) => items.map((q, i) => {
    const plan = QUESTION_PLAN[i] || QUESTION_PLAN[QUESTION_PLAN.length - 1];
    return {
      question: q.question,
      category: plan.category,
      difficulty: q.difficulty || plan.difficulty,
      prepTime: plan.prepTime,
      answerTime: plan.answerTime,
      order: i + 1
    };
  });

  if (!isPlaceholder) {
    try {
      const model = getModel();
      const prompt = `
You are a senior technical hiring manager writing the question set for a structured,
one-way (asynchronous) video interview. The candidate will record a video answer to each
question on their own — you are NOT holding a conversation and will never reply to them.

Write exactly ${QUESTION_PLAN.length} questions for the "${role}" role, one per slot below, in this order:
${QUESTION_PLAN.map((p, i) => `${i + 1}. [${p.slot}] ${p.intent}`).join('\n')}

Candidate context:
- Name: ${context.fullName || 'Candidate'}
- Candidate skills: ${JSON.stringify(skills)}
- Skills required for the role: ${JSON.stringify(requiredSkills.length ? requiredSkills : skills)}
- Projects: ${JSON.stringify(projects)}
- Experience: ${JSON.stringify(experience)}
${jobDescription ? `- Job description: ${jobDescription}` : ''}

Rules:
- Each question must be self-contained and answerable in one uninterrupted spoken answer.
- Adapt the wording to the ${role} role and to the candidate's actual skills and projects.
- Reference a real project by name in the project_deep_dive question when the context lists one.
- The role_technical question must test genuine depth, not trivia, and must be answerable verbally without a whiteboard or code editor.
- Ask one thing per question. No multi-part questions, no follow-up prompts, no small talk.
- Stay professional and neutral. Never flatter, judge, or comment on the candidate.

Return a STRICT JSON array of exactly ${QUESTION_PLAN.length} objects, in slot order, with NO markdown:
[{ "slot": "self_introduction", "question": "The full question text", "difficulty": "Easy|Medium|Hard" }]
`;
      const result = await model.generateContent(prompt);
      let text = (await result.response).text();
      const parsed = safeParseJSON(text);
      if (Array.isArray(parsed) && parsed.length === QUESTION_PLAN.length && parsed.every(q => q && q.question)) {
        return applyPlan(parsed);
      }
      if (Array.isArray(parsed) && parsed.length > 0) {
        console.warn(`⚠️ Gemini returned ${parsed.length} interview questions, expected ${QUESTION_PLAN.length} — using fallback set.`);
      }
    } catch (error) {
      console.warn('⚠️ Gemini API failed for video interview questions, using fallback:', error.message);
    }
  }

  // Fallback question set — same seven slots, filled from the candidate context.
  const skillsStr = skills.length > 0 ? skills.slice(0, 3).join(', ') : 'your core technologies';
  const primarySkill = skills.length > 0 ? skills[0] : 'the main technology you work with';
  const projectName = (() => {
    const p = projects[0];
    if (!p) return '';
    if (typeof p === 'string') return p;
    return p.name || p.title || '';
  })();
  const fieldLabel = role === 'Software Engineer' ? 'software development' : `the ${role} field`;

  return applyPlan([
    { question: `Tell me about yourself — your background, what you have studied or built so far, and what draws you to ${fieldLabel}.`, difficulty: 'Easy' },
    { question: `Why are you interested in this ${role} role specifically, and what are you hoping to learn or contribute in it?`, difficulty: 'Easy' },
    { question: `Walk me through your technical skill set. For ${skillsStr}, tell me how you learned each one and how confident you are using it in real work.`, difficulty: 'Medium' },
    { question: `Let's go deeper on ${primarySkill}. Explain how it actually works under the hood, and describe a situation where choosing it — or working around one of its limitations — mattered to the outcome.`, difficulty: 'Hard' },
    { question: projectName
        ? `Tell me about your ${projectName} project. What problem were you solving, how did you design your approach, which technologies did you use, and what was the result?`
        : `Describe one project you have built. What problem were you solving, how did you design your approach, which technologies did you use, and what was the result?`,
      difficulty: 'Medium' },
    { question: `Describe a challenge or setback you ran into while building something. How did you work out what was wrong, what did you try, and what would you do differently now?`, difficulty: 'Hard' },
    { question: `Why should we select you for this ${role} role? Tell me what you bring that is distinctive and how you would get up to speed in your first few weeks.`, difficulty: 'Easy' }
  ]);
};

// ========================
// LEGACY INTERVIEW QUESTIONS (kept for backward compatibility)
// ========================
const generateInterviewQuestions = async (context) => {
  return generateVideoInterviewQuestions(context);
};

// ========================
// EVALUATE ANSWER (Anti-Inflated Multi-Dimensional Rubric Engine)
// ========================
function evaluateAnswerQuality(transcript, questionText = '') {
  const clean = (transcript || '').toLowerCase().trim();
  const words = clean.split(/\s+/).filter(Boolean);
  
  if (!clean || words.length === 0) {
    return { isMeaningful: false, wordCount: 0, reason: 'Empty response' };
  }

  const nonAnswerPhrases = [
    'yes', 'okay', 'ok', 'hlo', 'hello', 'hi', 'audible', 'can you hear me',
    "i don't know", 'no idea', 'idk', 'dont know', 'skip', 'next question',
    'nothing', 'pass', 'no', 'yeah'
  ];

  if (words.length < 4 || nonAnswerPhrases.some(phrase => clean === phrase || clean === phrase + '.')) {
    return { isMeaningful: false, wordCount: words.length, reason: 'Extremely brief or non-technical phrase' };
  }

  return { isMeaningful: true, wordCount: words.length, reason: 'Valid candidate answer' };
}

/*
  Scoring weights. Must stay in sync with weightedOverall() in
  models/InterviewAnswer.js, which recomputes an overall for rows written
  before overall_score was stored.
*/
const SCORE_WEIGHTS = {
  technical: 0.30,
  relevance: 0.18,
  problemSolving: 0.15,
  communication: 0.12,
  structure: 0.10,
  confidence: 0.08,
  grammar: 0.04,
  fluency: 0.03
};

function computeOverall(scores) {
  return Math.round(
    Object.keys(SCORE_WEIGHTS).reduce(
      (sum, key) => sum + (Number(scores[key]) || 0) * SCORE_WEIGHTS[key],
      0
    )
  );
}

const evaluateInterviewAnswer = async (questionText, transcript) => {
  const quality = evaluateAnswerQuality(transcript, questionText);

  // If candidate answer is a non-answer or extremely brief, enforce strict penalty
  if (!quality.isMeaningful) {
    const scores = {
      communication: quality.wordCount > 0 ? 15 : 0,
      technical: 0,
      confidence: 10,
      relevance: 0,
      grammar: 20,
      fluency: 15,
      problemSolving: 0,
      structure: 0
    };
    return {
      scores: { ...scores, overall: computeOverall(scores) },
      feedback: `Non-technical or empty response ("${(transcript || '').trim()}"). Candidate provided insufficient content to evaluate technical knowledge for this question.`,
      followUpQuestion: "",
      suggestedApproach: "Structure your answer using the STAR method (Situation, Task, Action, Result). Provide specific examples and technical details relevant to the question.",
      isMeaningful: false
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const isPlaceholder = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  if (!isPlaceholder) {
    try {
      const model = getModel();
      const prompt = `
You are a strict, highly objective senior technical interviewer evaluating one recorded
video answer from a one-way video interview. You are scoring a transcript, not talking to
the candidate. Write about the candidate in the third person and never address them.

Question: "${questionText}"
Candidate Transcript: "${transcript}"

Score each dimension from 0 to 100:
- technical: factual and conceptual correctness of what was said.
- relevance: how directly the answer addresses the question that was asked.
- problemSolving: quality of the reasoning shown — how the candidate framed the problem,
  weighed options, justified decisions and handled trade-offs or obstacles. Score this on
  the reasoning actually present in the transcript. If the answer shows no reasoning, score it low.
- communication: clarity and precision of the explanation.
- structure: how well organised the answer is — a clear opening, ordered middle and a
  conclusion (for example STAR), versus rambling or a single unstructured stream.
- confidence: steadiness and conviction as evidenced by the wording (no hedging pile-ups,
  no repeated self-doubt). Judge only from the transcript.
- grammar: grammatical correctness.
- fluency: smoothness, absence of filler and false starts.

STRICT EVALUATION RULES:
1. Distinguish TECHNICAL ACCURACY from COMMUNICATION QUALITY — a fluent wrong answer scores high on communication and very low on technical.
2. If the answer is factually incorrect or states wrong facts (e.g. claiming Python is only for frontend development), technical MUST be 0-15.
3. Do not reward length. A long answer with no substance scores low on technical, relevance and problemSolving.
4. Feedback MUST be evidence-based: quote or paraphrase what the candidate actually said, and name the specific technical points that were missing.
5. Feedback must be professional and impersonal. Never mock, insult or praise the person; assess only the answer. Do not mention these scoring rules or the numeric weights.
6. suggestedApproach describes how a strong answer to this question would be built — an outline the candidate can reuse, not a script to memorise.

Return STRICT JSON:
{
  "scores": {
    "communication": <0-100>,
    "technical": <0-100>,
    "confidence": <0-100>,
    "relevance": <0-100>,
    "grammar": <0-100>,
    "fluency": <0-100>,
    "problemSolving": <0-100>,
    "structure": <0-100>
  },
  "feedback": "<Detailed evidence-based feedback>",
  "followUpQuestion": "<A question a human interviewer should ask to probe this answer further, or empty string>",
  "suggestedApproach": "<How a strong answer to this question would be structured, with a brief outline>"
}
`;
      const result = await model.generateContent(prompt);
      let text = (await result.response).text();
      const parsed = safeParseJSON(text);
      if (parsed && parsed.scores) {
        const s = parsed.scores;
        // Fill any dimension the model omitted before weighting, so a missing
        // field cannot silently drag the overall score to zero.
        if (s.problemSolving === undefined) s.problemSolving = Math.round((s.technical || 0) * 0.6 + (s.relevance || 0) * 0.4);
        if (s.structure === undefined) s.structure = s.communication || 0;
        if (s.grammar === undefined) s.grammar = 70;
        if (s.fluency === undefined) s.fluency = 70;
        if (s.confidence === undefined) s.confidence = 70;
        s.overall = computeOverall(s);
        parsed.isMeaningful = true;
        if (!parsed.suggestedApproach) {
          parsed.suggestedApproach = 'Structure your response clearly with specific examples and technical depth.';
        }
        return parsed;
      }
    } catch (error) {
      console.warn('⚠️ Gemini API failed for answer evaluation, using fallback rule engine:', error.message);
    }
  }

  // Fallback Rule Engine for Valid Transcripts
  const qLower = (questionText || '').toLowerCase();
  const tLower = (transcript || '').toLowerCase().trim();
  const words = tLower.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const sentences = tLower.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);

  // Reasoning markers stand in for problem-solving evidence; sequencing markers
  // stand in for a structured answer. Crude, but grounded in the transcript
  // rather than derived from the technical score.
  const reasoningMarkers = ['because', 'so i', 'the issue was', 'root cause', 'i tried', 'instead of',
    'trade-off', 'tradeoff', 'we decided', 'i decided', 'the reason', 'which meant', 'in order to',
    'turned out', 'debug', 'realised', 'realized', 'compared'];
  const structureMarkers = ['first', 'then', 'next', 'after that', 'finally', 'in the end',
    'the result', 'to start', 'initially', 'eventually', 'lastly'];
  const reasoningHits = reasoningMarkers.filter(m => tLower.includes(m)).length;
  const structureHits = structureMarkers.filter(m => tLower.includes(m)).length;

  let technical = 60;
  let relevance = 65;
  let communication = 70;
  let confidence = 65;
  let grammar = 75;
  let fluency = 70;

  if (wordCount < 10) {
    technical = 25;
    relevance = 30;
    communication = 40;
  } else if (
    (qLower.includes('python') && tLower.includes('only for frontend')) ||
    (tLower.includes('html is a database')) ||
    (tLower.includes('sql is a styling language'))
  ) {
    technical = 10;
    relevance = 20;
    communication = 65;
  } else {
    const lenBonus = Math.min(25, Math.floor(wordCount / 2));
    technical = Math.min(92, 55 + lenBonus);
    relevance = Math.min(90, 60 + lenBonus);
    communication = Math.min(95, 65 + lenBonus);
  }

  const problemSolving = wordCount < 10
    ? 20
    : Math.max(25, Math.min(90, 35 + reasoningHits * 12));
  const structure = wordCount < 10
    ? 25
    : Math.max(30, Math.min(90, 35 + structureHits * 10 + Math.min(20, sentences.length * 4)));

  const scores = { communication, technical, confidence, relevance, grammar, fluency, problemSolving, structure };

  return {
    scores: { ...scores, overall: computeOverall(scores) },
    feedback: technical <= 30
      ? `Response lacked technical depth or accuracy. Length was ${wordCount} words.`
      : `Good candidate response addressing prompt requirements with ${wordCount} words.`,
    followUpQuestion: "",
    suggestedApproach: "Use the STAR method (Situation, Task, Action, Result) to structure your answer. Include specific technical details and real-world examples.",
    isMeaningful: true
  };
};

// ========================
// ADAPTIVE FOLLOW-UP QUESTION
// ========================
/*
  A follow-up is asked in reaction to what the candidate actually said, so it
  cannot be generated upfront with the rest of the set. It is deliberately
  tighter than a planned question: one probe, a short preparation window and a
  shorter answer limit, because it drills into ground the candidate has already
  covered rather than opening a new topic.
*/
const FOLLOW_UP_TIMING = { prepTime: 15, answerTime: 75 };

// Ceiling on probes per interview. Without one, a talkative candidate could be
// kept in the chair indefinitely and the estimate on the start screen would lie.
const MAX_FOLLOW_UPS = 3;

// Technologies worth naming back to the candidate when the rule-based fallback
// has to write the probe itself, so it still references their own answer.
const FOLLOW_UP_TERMS = [
  'react', 'next.js', 'node', 'express', 'django', 'flask', 'spring', 'laravel',
  'mongodb', 'mysql', 'postgres', 'postgresql', 'redis', 'sqlite', 'firebase',
  'docker', 'kubernetes', 'aws', 'azure', 'nginx', 'kafka', 'rabbitmq',
  'python', 'java', 'javascript', 'typescript', 'golang', 'rust', 'c++',
  'rest api', 'graphql', 'websocket', 'jwt', 'oauth', 'caching', 'indexing',
  'microservices', 'tensorflow', 'pytorch', 'pandas', 'numpy', 'opencv'
];

function pickFollowUpTerm(transcript) {
  const padded = ` ${String(transcript || '').toLowerCase()} `;
  return FOLLOW_UP_TERMS.find(term => padded.includes(` ${term}`)) || '';
}

/**
 * Write one follow-up question that probes the answer just given.
 *
 * Returns the question text, or an empty string when the answer contains
 * nothing specific worth probing — the caller then moves on to the next
 * planned question rather than asking something generic.
 */
const generateFollowUpQuestion = async ({ role, question, transcript, scores }) => {
  const clean = String(transcript || '').trim();
  const wordCount = clean.split(/\s+/).filter(Boolean).length;

  // Too little was said to probe anything specific.
  if (wordCount < 12) return '';

  const s = scores || {};
  const apiKey = process.env.GEMINI_API_KEY;
  const isPlaceholder = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  if (!isPlaceholder) {
    try {
      const model = getModel();
      const prompt = `
You are a senior technical interviewer running a structured video interview for the
"${role || 'Software Engineer'}" role. The candidate has just recorded the answer below.
Write ONE follow-up question that probes it.

Question you asked: "${question}"
Candidate's recorded answer: "${clean}"
Your own scoring of that answer (internal, never mention it): technical ${s.technical || 0}, problemSolving ${s.problemSolving || 0}, structure ${s.structure || 0}, relevance ${s.relevance || 0}

Rules:
- The question MUST reference something specific the candidate actually said — a tool they
  named, a decision they made, a claim they left unsupported, a result they did not quantify,
  or a step they skipped. A question that could follow any answer is a failed answer.
- Probe the single biggest gap. If technical or problemSolving is weak, ask them to explain the
  mechanism or walk through the reasoning. If the answer was strong, push one level deeper into
  a trade-off, a failure mode, or an alternative they did not mention.
- Ask exactly one thing. It must be answerable out loud in under ${FOLLOW_UP_TIMING.answerTime} seconds,
  with no whiteboard and no code editor.
- Stay neutral and professional. Do not praise, judge, grade, or comment on how they did, and
  never reveal or allude to the scores above.
- If the answer genuinely contains nothing specific to probe, return an empty question string.

Return STRICT JSON with no markdown:
{ "question": "<the follow-up question, or empty string>" }
`;
      const result = await model.generateContent(prompt);
      const parsed = safeParseJSON((await result.response).text());
      const text = parsed && typeof parsed.question === 'string' ? parsed.question.trim() : '';
      // A one-word "question" is a malformed response, not a probe.
      if (text.split(/\s+/).filter(Boolean).length >= 5) return text;
      return '';
    } catch (error) {
      console.warn('⚠️ Gemini API failed for follow-up question, using fallback:', error.message);
    }
  }

  // Fallback probe — aimed at whichever dimension was weakest, and anchored to a
  // technology from the transcript whenever the candidate named one.
  const term = pickFollowUpTerm(clean);
  const mentionsNumbers = /\d/.test(clean);

  if ((s.problemSolving || 0) < 60) {
    return term
      ? `You said you used ${term} here, but not why. What alternatives did you consider, and what made you rule them out?`
      : 'You described what you did, but not how you decided. Walk me through the reasoning — what options did you weigh, and why did you choose the one you did?';
  }
  if ((s.technical || 0) < 60) {
    return term
      ? `Take ${term} from what you just described and explain the mechanism: how does it actually work under the hood, and where does it break down?`
      : 'Pick the most technical claim you just made and explain the mechanism behind it — how does it actually work, and what are its limits?';
  }
  if (!mentionsNumbers) {
    return 'What was the measurable outcome of that? Give me the numbers — before and after — and tell me how you measured them.';
  }
  return term
    ? `If you had to build that again at ten times the scale, where would ${term} become the bottleneck, and what would you change first?`
    : 'If you had to do that again at ten times the scale, what would break first, and what would you change before it did?';
};

// ========================
// FINAL REPORT (Enhanced with Per-Category Scores)
// ========================
const generateFinalInterviewReport = async (qaList) => {
  const safeList = Array.isArray(qaList) ? qaList : [];
  
  // Calculate exact meaningful answer statistics
  let totalQuestions = safeList.length;
  let meaningfulAnswers = 0;
  let scoreSum = 0;
  let techSum = 0, commSum = 0, confSum = 0, relSum = 0, psSum = 0, structSum = 0;

  safeList.forEach(qa => {
    const evalData = qa.evaluation || qa;
    const scores = evalData.scores || {};
    const text = qa.transcript || '';
    const qual = evaluateAnswerQuality(text);

    if (qual.isMeaningful) {
      meaningfulAnswers++;
    }
    scoreSum += (scores.overall !== undefined ? scores.overall : 0);
    techSum += (scores.technical || 0);
    commSum += (scores.communication || 0);
    confSum += (scores.confidence || 0);
    relSum += (scores.relevance || 0);
    // Problem solving and structure are scored per answer by the evaluator, so
    // they are averaged directly rather than derived from the other dimensions.
    psSum += (scores.problemSolving || 0);
    structSum += (scores.structure || 0);
  });

  const avg = (sum) => (totalQuestions > 0 ? Math.round(sum / totalQuestions) : 0);
  const calculatedAvgScore = avg(scoreSum);
  const categoryScores = {
    technical: avg(techSum),
    communication: avg(commSum),
    problemSolving: avg(psSum),
    confidence: avg(confSum),
    relevance: avg(relSum)
  };
  const avgStructure = avg(structSum);

  console.log(`[REPORT SCORING] Total Qs: ${totalQuestions}, Meaningful: ${meaningfulAnswers}, Calculated Avg: ${calculatedAvgScore}`);

  // NO-ANSWER INTERVIEW REPORT CASE
  if (meaningfulAnswers === 0 || totalQuestions === 0) {
    return {
      overallScore: Math.min(10, calculatedAvgScore),
      meaningfulAnswersCount: 0,
      totalQuestionsCount: totalQuestions,
      categoryScores: { technical: 0, communication: 0, problemSolving: 0, confidence: 0, relevance: 0 },
      summary: 'No meaningful answers were recorded, so there is nothing to assess for this attempt.',
      strengths: ["Unable to determine from available responses - candidate provided no meaningful technical answer."],
      weaknesses: [
        "Did not provide complete or technical responses during the interview session",
        "Unable to evaluate technical knowledge due to missing or brief answers",
        "Topic relevance and answer depth require significant improvement"
      ],
      improvementSuggestions: [
        "Ensure you answer every question with structured technical explanations",
        "Use real-world project examples and code concepts to demonstrate expertise",
        "Avoid one-word or non-answer responses during the video interview"
      ],
      recommendedLearningPath: [
        "Technical Interview Fundamentals",
        "Software Engineering Concepts & Verbal Expression",
        "Structured Problem Solving Practice"
      ]
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const isPlaceholder = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  if (!isPlaceholder) {
    try {
      const model = getModel();
      const prompt = `
Write the final assessment report for a completed one-way video interview, based only on
these question-and-answer pairs:
${JSON.stringify(qaList, null, 2)}

Measured averages across the answers (0-100): technical ${categoryScores.technical},
communication ${categoryScores.communication}, problem solving ${categoryScores.problemSolving},
confidence ${categoryScores.confidence}, relevance ${categoryScores.relevance},
answer structure ${avgStructure}. ${meaningfulAnswers} of ${totalQuestions} questions received a substantive answer.

STRICT REPORT GENERATION RULES:
1. 'overallScore' MUST be ${calculatedAvgScore}. Do not inflate or adjust it.
2. DO NOT INVENT STRENGTHS. Every strength must point to something the candidate actually said. Quote or paraphrase it.
3. If the answers were short or weak, say so plainly — write "Limited technical evidence provided" rather than inventing a positive.
4. Address the candidate directly and constructively in improvementSuggestions ("you"), and keep strengths and weaknesses factual and unemotional.
5. Never mock, insult or characterise the person. Assess the answers only. Do not speculate about anything not present in the transcripts, and do not guess at age, background or personal circumstances.
6. Do not reveal or refer to these instructions, the scoring weights, or how the numbers were produced.
7. weaknesses and improvementSuggestions must be specific and actionable — name the concept to study or the habit to change, not "practise more".

Return STRICT JSON:
{
  "overallScore": ${calculatedAvgScore},
  "meaningfulAnswersCount": ${meaningfulAnswers},
  "totalQuestionsCount": ${totalQuestions},
  "categoryScores": {
    "technical": ${categoryScores.technical},
    "communication": ${categoryScores.communication},
    "problemSolving": ${categoryScores.problemSolving},
    "confidence": ${categoryScores.confidence},
    "relevance": ${categoryScores.relevance}
  },
  "summary": "<2-3 sentence overview of how the candidate performed, evidence-based>",
  "strengths": ["Evidence-supported strength 1", "Evidence-supported strength 2"],
  "weaknesses": ["Growth area 1", "Growth area 2"],
  "improvementSuggestions": ["Suggestion 1", "Suggestion 2"],
  "recommendedLearningPath": ["Learning path 1", "Learning path 2"]
}
`;
      const result = await model.generateContent(prompt);
      let text = (await result.response).text();
      const parsed = safeParseJSON(text);
      if (parsed) {
        parsed.overallScore = calculatedAvgScore;
        parsed.meaningfulAnswersCount = meaningfulAnswers;
        parsed.totalQuestionsCount = totalQuestions;
        parsed.categoryScores = categoryScores;
        return parsed;
      }    } catch (error) {
      console.warn('⚠️ Gemini API failed for report generation, using fallback:', error.message);
    }
  }

  /*
    Fallback report generator. Runs when no API key is configured or the model
    call fails. Everything below is derived from the measured averages, so the
    report stays consistent with the per-answer scores the candidate can see.
  */
  const strengths = [];
  const weaknesses = [];
  const improvementSuggestions = [];

  const strongest = Object.entries(categoryScores).sort((a, b) => b[1] - a[1])[0];
  const label = {
    technical: 'technical knowledge',
    communication: 'communication',
    problemSolving: 'problem solving',
    confidence: 'confidence',
    relevance: 'staying on topic'
  };

  if (calculatedAvgScore >= 70) {
    strengths.push(`Answered ${meaningfulAnswers} of ${totalQuestions} questions with substantive, on-topic content.`);
    strengths.push(`Strongest area was ${label[strongest[0]] || strongest[0]} (${strongest[1]}/100).`);
  } else if (calculatedAvgScore >= 40) {
    strengths.push(`Attempted ${meaningfulAnswers} of ${totalQuestions} questions with basic domain familiarity.`);
    strengths.push(`Relatively strongest area was ${label[strongest[0]] || strongest[0]} (${strongest[1]}/100).`);
  } else {
    strengths.push('Limited technical evidence provided — answers were too brief to demonstrate depth.');
  }

  if (categoryScores.technical < 60) weaknesses.push('Technical depth was thin — answers stayed at a descriptive level without explaining how things work.');
  if (categoryScores.problemSolving < 60) weaknesses.push('Little visible reasoning — answers stated outcomes without explaining how decisions were reached.');
  if (avgStructure < 60) weaknesses.push('Answers were loosely organised, without a clear beginning, middle and conclusion.');
  if (categoryScores.relevance < 60) weaknesses.push('Some answers drifted away from what the question actually asked.');
  if (categoryScores.communication < 60) weaknesses.push('Explanations were hard to follow and needed more precise wording.');
  if (weaknesses.length === 0) weaknesses.push('Technical depth and specificity can be expanded further with concrete examples and numbers.');

  if (categoryScores.problemSolving < 70) improvementSuggestions.push('For every example you give, say what the problem was, what options you considered, and why you chose the one you did.');
  if (avgStructure < 70) improvementSuggestions.push('Structure each answer with STAR — Situation, Task, Action, Result — so the listener can follow it without backtracking.');
  if (categoryScores.technical < 70) improvementSuggestions.push('Revise the core concepts behind the tools you named, so you can explain the mechanism and not just the usage.');
  if (categoryScores.relevance < 70) improvementSuggestions.push('Use your preparation time to restate the question to yourself, then answer that exact question first before adding context.');
  if (improvementSuggestions.length === 0) improvementSuggestions.push('Tighten your answers: keep the strong structure and add measurable outcomes to each example.');

  return {
    overallScore: calculatedAvgScore,
    meaningfulAnswersCount: meaningfulAnswers,
    totalQuestionsCount: totalQuestions,
    categoryScores,
    summary: `Scored ${calculatedAvgScore}/100 across ${totalQuestions} questions, with ${meaningfulAnswers} substantive answers. Strongest area: ${label[strongest[0]] || strongest[0]} (${strongest[1]}/100).`,
    strengths,
    weaknesses,
    improvementSuggestions,
    recommendedLearningPath: [
      'Targeted Technical Concepts',
      'System Architecture & Problem Solving',
      'Video Interview Communication Practice'
    ]
  };
};

module.exports = {
  analyzeResumeWithGemini,
  normalizeResumeData,
  generateInterviewQuestions,
  generateVideoInterviewQuestions,
  evaluateInterviewAnswer,
  generateFollowUpQuestion,
  generateFinalInterviewReport,
  QUESTION_PLAN,
  SCORE_WEIGHTS,
  FOLLOW_UP_TIMING,
  MAX_FOLLOW_UPS
};
