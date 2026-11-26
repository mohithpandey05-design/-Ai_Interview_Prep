const AptitudeQuestion = require('../models/AptitudeQuestion');
const AptitudeResult = require('../models/AptitudeResult');
const User = require('../models/User');

/**
 * @desc    Start test (Fetch random questions with anti-repeat logic)
 * @route   GET /api/aptitude/start
 * @access  Private
 */
const startTest = async (req, res, next) => {
  try {
    // Get previously asked question IDs for anti-repeat, and previously wrong questions to repeat next time
    const [prevResult, wrongQuestions] = await Promise.all([
      AptitudeResult.findOne({ userId: req.user._id }),
      AptitudeResult.getWrongQuestions(req.user._id)
    ]);
    const excludeIds = prevResult ? (prevResult.askedQuestionIds || []) : [];

    const wrongByCategory = { Quantitative: [], Logical: [], Verbal: [] };
    for (const wq of wrongQuestions) {
      if (wrongByCategory[wq.category]) wrongByCategory[wq.category].push(wq);
    }

    // Helper: prioritize previously wrong questions in this category, then fill remaining slots with unseen questions
    const getQuestions = async (category) => {
      const retryQs = (wrongByCategory[category] || [])
        .slice(0, 5)
        .map(q => ({ ...q, isRetry: true }));
      const questions = [...retryQs];

      if (questions.length < 5) {
        const counts = { Easy: 0, Medium: 0, Hard: 0 };
        for (const q of retryQs) {
          if (counts[q.difficulty] !== undefined) counts[q.difficulty]++;
        }
        const targets = [
          { difficulty: 'Easy', want: Math.max(0, 2 - counts.Easy) },
          { difficulty: 'Medium', want: Math.max(0, 2 - counts.Medium) },
          { difficulty: 'Hard', want: Math.max(0, 1 - counts.Hard) }
        ];

        for (const t of targets) {
          if (questions.length >= 5 || t.want <= 0) continue;
          const activeExclusions = [...new Set([...excludeIds, ...questions.map(q => q._id)])];
          const fetched = await AptitudeQuestion.getRandomQuestions({
            category,
            difficulty: t.difficulty,
            excludeIds: activeExclusions,
            limit: Math.min(t.want, 5 - questions.length)
          });
          questions.push(...fetched);
        }
      }

      // If difficulty tiers didn't return 5 questions, fill remaining from category preserving excludeIds
      if (questions.length < 5) {
        const activeExclusions = [...new Set([...excludeIds, ...questions.map(q => q._id)])];
        const categoryUnasked = await AptitudeQuestion.getRandomQuestions({
          category,
          excludeIds: activeExclusions,
          limit: 5 - questions.length
        });
        questions.push(...categoryUnasked);
      }

      // ONLY if the entire category bank is exhausted for this user, fallback without excludeIds
      if (questions.length < 5) {
        const fallback = await AptitudeQuestion.getRandomQuestions({
          category,
          excludeIds: questions.map(q => q._id),
          limit: 5 - questions.length
        });
        questions.push(...fallback);
      }

      return questions;
    };

    const quantitative = await getQuestions('Quantitative');
    const logical = await getQuestions('Logical');
    const verbal = await getQuestions('Verbal');

    const allQuestions = [...quantitative, ...logical, ...verbal];
    const newQuestionIds = allQuestions.map(q => q._id);

    // Save asked question IDs for anti-repeat
    let result = await AptitudeResult.findOne({ userId: req.user._id });
    if (result) {
      result.askedQuestionIds = [...new Set([...(result.askedQuestionIds || []), ...newQuestionIds])];
      await result.save();
    } else {
      await AptitudeResult.create({
        userId: req.user._id,
        score: 0,
        totalQuestions: 15,
        correctAnswers: 0,
        wrongAnswers: 0,
        percentage: 0,
        status: 'FAIL',
        askedQuestionIds: newQuestionIds
      });
    }
    
    // Obfuscate correct answers
    const safeQuestions = allQuestions.map(q => ({
      _id: q._id,
      question: q.question,
      options: q.options,
      category: q.category,
      difficulty: q.difficulty,
      isRetry: Boolean(q.isRetry)
    }));

    const selectedRole = req.user.selectedRole || req.user.detectedRole || 'Software Engineer';

    res.status(200).json({
      success: true,
      questions: safeQuestions,
      totalDurationMinutes: 15,
      selectedRole
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Submit test and calculate result
 * @route   POST /api/aptitude/submit
 * @access  Private
 */
const submitTest = async (req, res, next) => {
  try {
    const { answers } = req.body; // array of { questionId, selectedOption }

    if (!answers || !Array.isArray(answers)) {
      res.status(400);
      throw new Error('Invalid submission payload');
    }

    let correctCount = 0;
    let wrongCount = 0;
    const totalQuestions = answers.length || 15;
    const submittedIds = answers.map(a => a.questionId).filter(Boolean);
    const wrongQuestionIds = [];
    const correctQuestionIds = [];
    const wrongDetails = [];

    for (const ans of answers) {
      const q = await AptitudeQuestion.findById(ans.questionId);
      if (q) {
        if (q.correctAnswer === ans.selectedOption) {
          correctCount++;
          correctQuestionIds.push(q._id);
        } else if (ans.selectedOption !== null && ans.selectedOption !== '') {
          wrongCount++;
          wrongQuestionIds.push(q._id);
          wrongDetails.push({
            _id: q._id,
            question: q.question,
            category: q.category,
            difficulty: q.difficulty,
            selectedOption: ans.selectedOption,
            correctAnswer: q.correctAnswer
          });
        }
      }
    }

    await AptitudeResult.syncWrongQuestions(req.user._id, {
      wrongIds: wrongQuestionIds,
      correctIds: correctQuestionIds
    });

    const percentage = Math.round((correctCount / totalQuestions) * 100);
    const status = percentage >= 60 ? 'PASS' : 'FAIL';

    // Save or update result
    let result = await AptitudeResult.findOne({ userId: req.user._id });

    if (result) {
      result.score = correctCount;
      result.totalQuestions = totalQuestions;
      result.correctAnswers = correctCount;
      result.wrongAnswers = wrongCount;
      result.percentage = percentage;
      result.status = status;
      result.askedQuestionIds = [...new Set([...(result.askedQuestionIds || []), ...submittedIds])];
      result.completedAt = new Date();
      await result.save();
    } else {
      result = await AptitudeResult.create({
        userId: req.user._id,
        score: correctCount,
        totalQuestions,
        correctAnswers: correctCount,
        wrongAnswers: wrongCount,
        percentage,
        status,
        askedQuestionIds: submittedIds
      });
    }

    // Update user profile
    const user = await User.findById(req.user._id);
    if (user) {
      user.aptitudeCompleted = true;
      await user.save();
    }

    res.status(200).json({
      success: true,
      message: 'Test submitted successfully',
      result,
      wrongQuestions: wrongDetails
    });

  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get test result
 * @route   GET /api/aptitude/result
 * @access  Private
 */
const getResult = async (req, res, next) => {
  try {
    const result = await AptitudeResult.findOne({ userId: req.user._id });
    if (!result) {
      return res.status(200).json({
        success: true,
        result: null
      });
    }

    res.status(200).json({
      success: true,
      result
    });

  } catch (error) {
    next(error);
  }
};

module.exports = {
  startTest,
  submitTest,
  getResult
};
