const { pool } = require('../config/database');
const { getStarterCodeForQuestion, getSpecForQuestion } = require('../utils/codingTemplates');

function parseJson(val, defaultVal = []) {
  if (val === null || val === undefined || val === '') return defaultVal;
  if (typeof val === 'string') {
    try { return JSON.parse(val); } catch (e) { return defaultVal; }
  }
  return val;
}

function buildFunctionSignature(row, executionSpec) {
  if (executionSpec) {
    if (executionSpec.mode === 'design') {
      return {
        methodName: executionSpec.className || 'Solution',
        paramHint: (executionSpec.ctorParams || []).map(p => `${p.name}: ${p.type}`).join(', '),
        returnType: 'class',
        mode: 'design'
      };
    }
    return {
      methodName: executionSpec.methodName,
      paramHint: (executionSpec.params || []).map(p => `${p.name}: ${p.type}`).join(', '),
      returnType: executionSpec.returnType || 'any',
      mode: executionSpec.mode || 'method'
    };
  }
  const spec = getSpecForQuestion(row.title);
  return spec ? { methodName: spec.methodName, paramHint: spec.paramHint, returnType: spec.returnType } : null;
}

function formatCodingQuestion(row) {
  if (!row) return null;

  const tags = parseJson(row.tags, []);
  const parsedTopics = parseJson(row.topics, null);
  const topics = (parsedTopics && Array.isArray(parsedTopics) && parsedTopics.length > 0)
    ? parsedTopics
    : (tags.length > 0 ? tags.map(t => String(t).toUpperCase()) : ['DSA']);
  const executionSpec = parseJson(row.execution_spec, null);
  const storedStarter = parseJson(row.starter_code, null);

  return {
    _id: row.id,
    id: row.id,
    sheetSr: row.sheet_sr || null,
    title: row.title,
    description: row.description,
    difficulty: row.difficulty,
    category: row.category || 'DSA',
    subtopic: row.subtopic || '',
    sourceUrl: row.source_url || '',
    role: row.role || 'Software Engineer',
    tags,
    topics,
    inputFormat: row.input_format,
    outputFormat: row.output_format,
    constraints: row.constraints,
    followUp: row.follow_up || null,
    acceptanceRate: row.acceptance_rate || '78.5%',
    submissionsCount: row.submissions_count || 1240,
    hints: parseJson(row.hints, []),
    similarQuestions: parseJson(row.similar_questions, []),
    sampleInput: row.sample_input,
    sampleOutput: row.sample_output,
    executionSpec,
    starterCode: getStarterCodeForQuestion(row.title, storedStarter, executionSpec),
    functionSignature: buildFunctionSignature(row, executionSpec),
    testCases: parseJson(row.test_cases, []),
    hiddenTestCases: parseJson(row.hidden_test_cases, []),
    language: row.language || 'cpp,java,python,javascript',
    createdAt: row.created_at,
    updatedAt: row.updated_at
  };
}

class CodingQuestion {
  static async findById(id) {
    if (!id) return null;
    const [rows] = await pool.execute('SELECT * FROM coding_questions WHERE id = ?', [id]);
    if (rows.length === 0) return null;
    return formatCodingQuestion(rows[0]);
  }

  static async deleteMany() {
    await pool.execute('DELETE FROM coding_questions');
  }

  static async upsertMany(docs) {
    if (!docs || docs.length === 0) return;
    for (const doc of docs) {
      let existing = [];
      if (doc.sheetSr) {
        [existing] = await pool.execute('SELECT id FROM coding_questions WHERE sheet_sr = ? LIMIT 1', [doc.sheetSr]);
      }
      if (existing.length === 0) {
        [existing] = await pool.execute('SELECT id FROM coding_questions WHERE title = ? AND sheet_sr IS NULL LIMIT 1', [doc.title]);
      }

      const constraintsStr = Array.isArray(doc.constraints)
        ? doc.constraints.join('\n')
        : (doc.constraints || '');
      const acceptanceStr = typeof doc.acceptanceRate === 'number'
        ? `${doc.acceptanceRate}%`
        : (doc.acceptanceRate || '78.5%');

      const params = [
        doc.title,
        doc.description,
        doc.difficulty,
        doc.category || 'DSA',
        doc.subtopic || '',
        doc.sourceUrl || '',
        doc.sheetSr || null,
        doc.role || 'Software Engineer',
        JSON.stringify(doc.tags || []),
        JSON.stringify(doc.topics || doc.tags || []),
        doc.inputFormat,
        doc.outputFormat,
        constraintsStr,
        doc.followUp || null,
        acceptanceStr,
        doc.submissionsCount || 1240,
        JSON.stringify(doc.hints || []),
        JSON.stringify(doc.similarQuestions || []),
        doc.sampleInput,
        doc.sampleOutput,
        JSON.stringify(doc.starterCode || {}),
        doc.executionSpec ? JSON.stringify(doc.executionSpec) : null,
        JSON.stringify(doc.testCases || []),
        JSON.stringify(doc.hiddenTestCases || []),
        doc.language || 'cpp,java,python,javascript'
      ];

      if (existing.length > 0) {
        const sql = `
          UPDATE coding_questions SET
            title = ?, description = ?, difficulty = ?, category = ?, subtopic = ?,
            source_url = ?, sheet_sr = ?, role = ?, tags = ?, topics = ?,
            input_format = ?, output_format = ?, constraints = ?, follow_up = ?,
            acceptance_rate = ?, submissions_count = ?, hints = ?, similar_questions = ?,
            sample_input = ?, sample_output = ?, starter_code = ?, execution_spec = ?,
            test_cases = ?, hidden_test_cases = ?, language = ?
          WHERE id = ?
        `;
        await pool.execute(sql, [...params, existing[0].id]);
      } else {
        const sql = `
          INSERT INTO coding_questions (
            title, description, difficulty, category, subtopic, source_url, sheet_sr,
            role, tags, topics, input_format, output_format, constraints, follow_up,
            acceptance_rate, submissions_count, hints, similar_questions, sample_input,
            sample_output, starter_code, execution_spec, test_cases, hidden_test_cases, language
          ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        `;
        await pool.execute(sql, params);
      }
    }
  }

  static async insertMany(docs) {
    return this.upsertMany(docs);
  }

  /**
   * Draw a randomized set of progressive coding questions from the full DB pool.
   * Prefers unsolved questions for this user and avoids repeating topics back-to-back.
   */
  static async getProgressionQuestions(tag = 'dsa', userId = null, options = {}) {
    const { topic = '', difficulty = '', count = 5 } = options || {};
    const targetCount = Math.max(1, Math.min(10, parseInt(count, 10) || 5));

    let solvedIds = new Set();
    if (userId) {
      const [solvedRows] = await pool.execute(
        "SELECT question_id FROM coding_results WHERE user_id = ? AND status = 'PASS'",
        [userId]
      );
      solvedIds = new Set(solvedRows.map(r => r.question_id));
    }

    const clauses = [];
    const params = [];
    if (topic && topic !== 'all') {
      clauses.push('(category = ? OR JSON_CONTAINS(topics, ?))');
      params.push(topic, JSON.stringify(topic));
    }
    if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
      clauses.push('difficulty = ?');
      params.push(difficulty);
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const [allRows] = await pool.execute(
      `SELECT id, difficulty, category FROM coding_questions ${whereSql}`,
      params
    );

    if (!allRows || allRows.length === 0) return [];

    // Cryptographically/unbiased Fisher-Yates shuffle
    const shuffle = (arr) => {
      const a = [...arr];
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
      }
      return a;
    };

    const pickByDifficulty = (diffList) => {
      const chosenIds = [];
      const usedSet = new Set();
      const usedCategories = new Set();

      for (const d of diffList) {
        let poolRows = allRows.filter(r => (!d || r.difficulty === d) && !usedSet.has(r.id));
        if (poolRows.length === 0) poolRows = allRows.filter(r => !usedSet.has(r.id));
        if (poolRows.length === 0) break;

        // Prioritize unsolved + unseen topics for rich randomized coverage
        const unsolvedFreshTopic = poolRows.filter(r => !solvedIds.has(r.id) && !usedCategories.has(r.category));
        const unsolvedAny = poolRows.filter(r => !solvedIds.has(r.id));
        const freshTopicAny = poolRows.filter(r => !usedCategories.has(r.category));

        const candidates = shuffle(
          unsolvedFreshTopic.length > 0 ? unsolvedFreshTopic :
          (unsolvedAny.length > 0 ? unsolvedAny :
          (freshTopicAny.length > 0 ? freshTopicAny : poolRows))
        );

        const picked = candidates[0];
        if (picked) {
          chosenIds.push(picked.id);
          usedSet.add(picked.id);
          usedCategories.add(picked.category);
        }
      }
      return chosenIds;
    };

    const diffSequence = difficulty
      ? Array(targetCount).fill(difficulty)
      : (targetCount === 5
        ? ['Easy', 'Easy', 'Medium', 'Medium', 'Hard']
        : Array.from({ length: targetCount }, (_, i) => ['Easy', 'Medium', 'Hard'][i % 3]));

    const pickedIds = pickByDifficulty(diffSequence);
    if (pickedIds.length === 0) return [];

    const placeholders = pickedIds.map(() => '?').join(',');
    const [fullRows] = await pool.execute(
      `SELECT * FROM coding_questions WHERE id IN (${placeholders})`,
      pickedIds
    );
    const byId = new Map(fullRows.map(r => [r.id, formatCodingQuestion(r)]));
    return pickedIds.map(id => byId.get(id)).filter(Boolean);
  }

  static async getCatalog({ topic = '', difficulty = '', search = '', page = 1, limit = 50 } = {}) {
    const clauses = [];
    const params = [];

    if (topic && topic !== 'all') {
      clauses.push('category = ?');
      params.push(topic);
    }
    if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
      clauses.push('difficulty = ?');
      params.push(difficulty);
    }
    if (search && search.trim()) {
      clauses.push('(title LIKE ? OR subtopic LIKE ? OR category LIKE ?)');
      const term = `%${search.trim()}%`;
      params.push(term, term, term);
    }

    const whereSql = clauses.length > 0 ? `WHERE ${clauses.join(' AND ')}` : '';
    const safeLimit = Math.max(1, Math.min(600, parseInt(limit, 10) || 50));
    const safePage = Math.max(1, parseInt(page, 10) || 1);
    const offset = (safePage - 1) * safeLimit;

    const [[countRow]] = await pool.execute(`SELECT COUNT(*) AS total FROM coding_questions ${whereSql}`, params);
    const [rows] = await pool.query(
      `SELECT id, sheet_sr, title, difficulty, category, subtopic, topics, acceptance_rate, source_url FROM coding_questions ${whereSql} ORDER BY COALESCE(sheet_sr, 999999), id LIMIT ${safeLimit} OFFSET ${offset}`,
      params
    );
    const [topicRows] = await pool.query(
      'SELECT category AS topic, COUNT(*) AS count FROM coding_questions GROUP BY category ORDER BY MIN(COALESCE(sheet_sr, 999999)), category'
    );

    return {
      total: countRow ? countRow.total : 0,
      page: safePage,
      limit: safeLimit,
      topics: topicRows,
      items: rows.map(r => ({
        _id: r.id,
        id: r.id,
        sheetSr: r.sheet_sr,
        title: r.title,
        difficulty: r.difficulty,
        category: r.category,
        subtopic: r.subtopic || '',
        topics: parseJson(r.topics, []),
        acceptanceRate: r.acceptance_rate || '78.5%',
        sourceUrl: r.source_url || ''
      }))
    };
  }
}

module.exports = CodingQuestion;
