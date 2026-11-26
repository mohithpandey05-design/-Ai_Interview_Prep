const axios = require('axios');
const fs = require('fs');
const path = require('path');
const os = require('os');
const { spawnSync } = require('child_process');

const { wrapCodeForQuestion, splitHarnessOutput } = require('../utils/codingTemplates');

const PYTHON_CMD = process.env.PYTHON_CMD
  || (spawnSync('python3', ['--version'], { encoding: 'utf-8' }).status === 0 ? 'python3' : 'python');

const LANGUAGE_MAP = {
  'cpp': 54,
  'java': 62,
  'python': 71,
  'javascript': 63
};

function validateLanguageSyntax(language, code) {
  if (!code || typeof code !== 'string') {
    return { valid: false, message: 'Empty or invalid source code submitted.' };
  }

  const trimmed = code.trim();

  if (language === 'cpp') {
    const isCppHint = trimmed.includes('#include') || trimmed.includes('int main') || trimmed.includes('std::') || trimmed.includes('using namespace') || trimmed.includes('vector<') || trimmed.includes('public:') || trimmed.includes('class ') || trimmed.includes('TreeNode') || trimmed.includes('ListNode');
    const isPython = !isCppHint && (
      /^\s*def\s+[a-zA-Z_]/m.test(trimmed) ||
      /^\s*from\s+[a-zA-Z_]+.*import/m.test(trimmed) ||
      (trimmed.includes('print(') && !trimmed.includes('cout'))
    );
    if (isPython) {
      return {
        valid: false,
        message: 'Compilation Error: Submitted code contains Python syntax but selected language is C++.'
      };
    }
  }

  if (language === 'python') {
    const isCppOrJava = (
      trimmed.includes('#include <') ||
      trimmed.includes('public class ') ||
      trimmed.includes('std::cout') ||
      trimmed.includes('int main(') ||
      trimmed.includes('System.out.print')
    );
    if (isCppOrJava) {
      return {
        valid: false,
        message: 'Compilation Error: Submitted code contains C++/Java syntax but selected language is Python.'
      };
    }
  }

  if (language === 'java') {
    const isJava = trimmed.includes('class ') || trimmed.includes('System.out') || trimmed.includes('public static void main') || trimmed.includes('import java.');
    const isPython = !isJava && (
      /^\s*def\s+[a-zA-Z_]/m.test(trimmed) ||
      /^\s*from\s+[a-zA-Z_]+.*import/m.test(trimmed) ||
      trimmed.includes('print(')
    );
    if (isPython) {
      return {
        valid: false,
        message: 'Compilation Error: Submitted code contains Python syntax but selected language is Java.'
      };
    }
  }

  if (language === 'javascript') {
    const isCppOrJava = (
      trimmed.includes('#include <') ||
      trimmed.includes('public class ') ||
      trimmed.includes('std::cout')
    );
    if (isCppOrJava) {
      return {
        valid: false,
        message: 'Compilation Error: Submitted code contains C++/Java syntax but selected language is JavaScript.'
      };
    }
  }

  return { valid: true };
}

const executeCode = async (language, code, input = '', options = {}) => {
  const syntaxCheck = validateLanguageSyntax(language, code);
  if (!syntaxCheck.valid) {
    return {
      stdout: null,
      debugStdout: '',
      stderr: syntaxCheck.message,
      compile_output: syntaxCheck.message,
      status: 'Compilation Error',
      runtimeMs: 0
    };
  }

  const { wrappedCode, isHarnessWrapped } = wrapCodeForQuestion(
    options.questionTitle,
    language,
    code,
    options.executionSpec || null
  );

  const finalizeResult = (result) => {
    const rawOut = result && result.stdout ? result.stdout : '';
    const { debugStdout, returnOutput } = splitHarnessOutput(rawOut, isHarnessWrapped);
    return {
      ...result,
      stdout: result.stdout === null ? null : returnOutput,
      debugStdout: debugStdout || ''
    };
  };

  const apiKey = process.env.JUDGE0_API_KEY;
  const isPlaceholderKey = !apiKey || apiKey.includes('your_') || apiKey.length < 10;

  if (isPlaceholderKey) {
    return finalizeResult(runLocalCodeExecution(language, wrappedCode, input));
  }

  const languageId = LANGUAGE_MAP[language];
  console.log('[CODING] Language:', language);
  console.log('[CODING] Judge0 language ID:', languageId);

  if (!languageId) return finalizeResult(runLocalCodeExecution(language, wrappedCode, input));

  let host = "";
  try { host = new URL(process.env.JUDGE0_API_URL).host; } catch(e){}

  const reqOptions = {
    method: 'POST',
    url: `${process.env.JUDGE0_API_URL}/submissions`,
    params: { base64_encoded: 'true', wait: 'true' },
    headers: {
      'content-type': 'application/json',
      'X-RapidAPI-Key': apiKey,
      'X-RapidAPI-Host': host
    },
    data: {
      language_id: languageId,
      source_code: Buffer.from(wrappedCode).toString('base64'),
      stdin: input ? Buffer.from(input).toString('base64') : undefined
    }
  };

  try {
    const t0 = Date.now();
    const response = await axios.request(reqOptions);
    const data = response.data;
    const runtimeMs = data.time ? Math.round(parseFloat(data.time) * 1000) : (Date.now() - t0);

    const stdout = data.stdout ? Buffer.from(data.stdout, 'base64').toString('utf-8') : null;
    const stderr = data.stderr ? Buffer.from(data.stderr, 'base64').toString('utf-8') : null;
    const compileOutput = data.compile_output ? Buffer.from(data.compile_output, 'base64').toString('utf-8') : null;
    
    let status = "Accepted";
    if (data.status) {
      if (data.status.id === 3) status = "Accepted";
      else if (data.status.id === 4) status = "Wrong Answer";
      else if (data.status.id === 5) status = "Time Limit Exceeded";
      else if (data.status.id === 6) status = "Compilation Error";
      else status = "Runtime Error";
    }

    return finalizeResult({
      stdout,
      stderr,
      compile_output: compileOutput,
      status,
      runtimeMs
    });
  } catch (error) {
    console.warn("⚠️ Remote Judge0 API failed. Falling back to local execution engine:", error.message);
    return finalizeResult(runLocalCodeExecution(language, wrappedCode, input));
  }
};

/**
 * Native Local Execution Engine (Supports Python 3, C++17, Node.js, Java)
 */
function runLocalCodeExecution(language, code, input = '') {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'prepai_code_'));

  try {
    const inputFilePath = path.join(tmpDir, 'input.txt');
    fs.writeFileSync(inputFilePath, input || '', 'utf-8');

    if (language === 'python') {
      const codeFilePath = path.join(tmpDir, 'solution.py');
      fs.writeFileSync(codeFilePath, code, 'utf-8');

      const t0 = process.hrtime.bigint();
      const res = spawnSync(PYTHON_CMD, [codeFilePath], {
        input: input || '',
        encoding: 'utf-8',
        timeout: 4000
      });
      const runtimeMs = Math.max(1, Math.round(Number(process.hrtime.bigint() - t0) / 1e6));

      if (res.error && res.error.code === 'ETIMEDOUT') {
        return { stdout: null, stderr: 'Execution timed out (Limit 4s)', compile_output: null, status: 'Time Limit Exceeded', runtimeMs };
      }
      if (res.error) {
        return { stdout: null, stderr: res.error.message, compile_output: null, status: 'Runtime Error', runtimeMs };
      }

      if (res.status !== 0) {
        const errText = res.stderr || res.stdout || 'Python Runtime Exception';
        const isSyntax = errText.includes('SyntaxError') || errText.includes('IndentationError');
        return {
          stdout: res.stdout || null,
          stderr: errText,
          compile_output: isSyntax ? errText : null,
          status: isSyntax ? 'Compilation Error' : 'Runtime Error',
          runtimeMs
        };
      }

      return { stdout: res.stdout || '', stderr: null, compile_output: null, status: 'Accepted', runtimeMs };
    }

    if (language === 'cpp') {
      const codeFilePath = path.join(tmpDir, 'main.cpp');
      const exeFilePath = path.join(tmpDir, process.platform === 'win32' ? 'main.exe' : 'main');
      fs.writeFileSync(codeFilePath, code, 'utf-8');

      const compileRes = spawnSync('g++', ['-O2', '-std=c++17', codeFilePath, '-o', exeFilePath], {
        encoding: 'utf-8',
        timeout: 8000
      });

      if (compileRes.status !== 0 || compileRes.error) {
        const compileErr = compileRes.stderr || compileRes.stdout || 'Compilation failed';
        return {
          stdout: null,
          stderr: compileErr,
          compile_output: compileErr,
          status: 'Compilation Error',
          runtimeMs: 0
        };
      }

      const t0 = process.hrtime.bigint();
      const execRes = spawnSync(exeFilePath, [], {
        input: input || '',
        encoding: 'utf-8',
        timeout: 4000
      });
      const runtimeMs = Math.max(1, Math.round(Number(process.hrtime.bigint() - t0) / 1e6));

      if (execRes.error && execRes.error.code === 'ETIMEDOUT') {
        return { stdout: null, stderr: 'Time Limit Exceeded (Limit 4s)', compile_output: null, status: 'Time Limit Exceeded', runtimeMs };
      }

      if (execRes.status !== 0) {
        return { stdout: execRes.stdout || null, stderr: execRes.stderr || 'Runtime Error', compile_output: null, status: 'Runtime Error', runtimeMs };
      }

      return { stdout: execRes.stdout || '', stderr: null, compile_output: null, status: 'Accepted', runtimeMs };
    }

    if (language === 'javascript') {
      const codeFilePath = path.join(tmpDir, 'solution.js');
      fs.writeFileSync(codeFilePath, code, 'utf-8');

      const t0 = process.hrtime.bigint();
      const res = spawnSync('node', [codeFilePath], {
        input: input || '',
        encoding: 'utf-8',
        timeout: 4000
      });
      const runtimeMs = Math.max(1, Math.round(Number(process.hrtime.bigint() - t0) / 1e6));

      if (res.error && res.error.code === 'ETIMEDOUT') {
        return { stdout: null, stderr: 'Execution timed out', compile_output: null, status: 'Time Limit Exceeded', runtimeMs };
      }

      if (res.status !== 0) {
        const errText = res.stderr || 'JavaScript Runtime Error';
        const isSyntax = errText.includes('SyntaxError');
        return {
          stdout: res.stdout || null,
          stderr: errText,
          compile_output: isSyntax ? errText : null,
          status: isSyntax ? 'Compilation Error' : 'Runtime Error',
          runtimeMs
        };
      }

      return { stdout: res.stdout || '', stderr: null, compile_output: null, status: 'Accepted', runtimeMs };
    }

    if (language === 'java') {
      const codeFilePath = path.join(tmpDir, 'Main.java');
      fs.writeFileSync(codeFilePath, code, 'utf-8');

      const compileRes = spawnSync('javac', [codeFilePath], {
        encoding: 'utf-8',
        timeout: 8000
      });

      if (compileRes.status !== 0) {
        const compileErr = compileRes.stderr || 'Java Compilation Error';
        return { stdout: null, stderr: compileErr, compile_output: compileErr, status: 'Compilation Error', runtimeMs: 0 };
      }

      const t0 = process.hrtime.bigint();
      const execRes = spawnSync('java', ['-cp', tmpDir, 'Main'], {
        input: input || '',
        encoding: 'utf-8',
        timeout: 4000
      });
      const runtimeMs = Math.max(1, Math.round(Number(process.hrtime.bigint() - t0) / 1e6));

      if (execRes.error && execRes.error.code === 'ETIMEDOUT') {
        return { stdout: null, stderr: 'Time Limit Exceeded (Limit 4s)', compile_output: null, status: 'Time Limit Exceeded', runtimeMs };
      }

      if (execRes.status !== 0) {
        return { stdout: execRes.stdout || null, stderr: execRes.stderr || 'Java Runtime Error', compile_output: null, status: 'Runtime Error', runtimeMs };
      }

      return { stdout: execRes.stdout || '', stderr: null, compile_output: null, status: 'Accepted', runtimeMs };
    }

    return { stdout: 'Unsupported language', stderr: null, compile_output: null, status: 'Runtime Error', runtimeMs: 0 };

  } catch (err) {
    return { stdout: null, stderr: err.message, compile_output: err.message, status: 'Runtime Error', runtimeMs: 0 };
  } finally {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }
}

module.exports = {
  executeCode,
  validateLanguageSyntax
};
