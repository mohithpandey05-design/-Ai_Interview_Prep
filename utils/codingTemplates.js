/**
 * LeetCode-Style Predefined Function Templates & Transparent Execution Harnesses
 *
 * Supplies starter code signatures per problem (Python 3, C++17, Java, JavaScript)
 * and injects a lightweight runner driver at execution time unless the candidate
 * wrote a full standalone program with main() / explicit stdin reads.
 */

const { buildStarterCodeFromSpec, wrapWithUniversalHarness } = require('./universalHarness');

const PROBLEM_SPECS = {
  'Reverse a String': {
    methodName: 'reverseString',
    params: [{ name: 's', type: 'string' }],
    returnType: 'string',
    paramHint: 's: string',
    starterCode: {
      python: `class Solution:\n    def reverseString(self, s: str) -> str:\n        # Write your code here\n        return s[::-1]`,
      cpp: `class Solution {\npublic:\n    string reverseString(string s) {\n        // Write your code here\n        \n    }\n};`,
      java: `class Solution {\n    public String reverseString(String s) {\n        // Write your code here\n        return "";\n    }\n}`,
      javascript: `/**\n * @param {string} s\n * @return {string}\n */\nvar reverseString = function(s) {\n    // Write your code here\n    \n};`
    }
  },
  'Two Sum': {
    methodName: 'twoSum',
    params: [{ name: 'nums', type: 'int[]' }, { name: 'target', type: 'int' }],
    returnType: 'int[]',
    paramHint: 'nums: int[], target: int',
    starterCode: {
      python: `class Solution:\n    def twoSum(self, nums: List[int], target: int) -> List[int]:\n        # Return indices [i, j]\n        `,
      cpp: `class Solution {\npublic:\n    vector<int> twoSum(vector<int>& nums, int target) {\n        // Return indices {i, j}\n        \n    }\n};`,
      java: `class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Return indices new int[]{i, j}\n        return new int[]{};\n    }\n}`,
      javascript: `/**\n * @param {number[]} nums\n * @param {number} target\n * @return {number[]}\n */\nvar twoSum = function(nums, target) {\n    // Return [i, j]\n    \n};`
    }
  },
  'Palindrome Check': {
    methodName: 'isPalindrome',
    params: [{ name: 's', type: 'string' }],
    returnType: 'boolean',
    paramHint: 's: string',
    starterCode: {
      python: `class Solution:\n    def isPalindrome(self, s: str) -> bool:\n        # Return True or False\n        `,
      cpp: `class Solution {\npublic:\n    bool isPalindrome(string s) {\n        // Return true or false\n        \n    }\n};`,
      java: `class Solution {\n    public boolean isPalindrome(String s) {\n        // Return true or false\n        return false;\n    }\n}`,
      javascript: `/**\n * @param {string} s\n * @return {boolean}\n */\nvar isPalindrome = function(s) {\n    // Return true or false\n    \n};`
    }
  },
  'Find Maximum Element': {
    methodName: 'findMax',
    params: [{ name: 'nums', type: 'int[]' }],
    returnType: 'int',
    paramHint: 'nums: int[]',
    starterCode: {
      python: `class Solution:\n    def findMax(self, nums: List[int]) -> int:\n        # Return the maximum integer\n        `,
      cpp: `class Solution {\npublic:\n    int findMax(vector<int>& nums) {\n        // Return the maximum integer\n        \n    }\n};`,
      java: `class Solution {\n    public int findMax(int[] nums) {\n        // Return the maximum integer\n        return 0;\n    }\n}`,
      javascript: `/**\n * @param {number[]} nums\n * @return {number}\n */\nvar findMax = function(nums) {\n    // Return the maximum integer\n    \n};`
    }
  },
  'FizzBuzz': {
    methodName: 'fizzBuzz',
    params: [{ name: 'n', type: 'int' }],
    returnType: 'string[]',
    paramHint: 'n: int',
    starterCode: {
      python: `class Solution:\n    def fizzBuzz(self, n: int) -> List[str]:\n        # Return a list of strings for 1..n\n        `,
      cpp: `class Solution {\npublic:\n    vector<string> fizzBuzz(int n) {\n        // Return a vector of strings for 1..n\n        \n    }\n};`,
      java: `class Solution {\n    public List<String> fizzBuzz(int n) {\n        // Return a List<String> for 1..n\n        return new ArrayList<>();\n    }\n}`,
      javascript: `/**\n * @param {number} n\n * @return {string[]}\n */\nvar fizzBuzz = function(n) {\n    // Return an array of strings for 1..n\n    \n};`
    }
  },
  'Valid Parentheses': {
    methodName: 'isValid',
    params: [{ name: 's', type: 'string' }],
    returnType: 'boolean',
    paramHint: 's: string',
    starterCode: {
      python: `class Solution:\n    def isValid(self, s: str) -> bool:\n        # Return True if brackets are valid, else False\n        `,
      cpp: `class Solution {\npublic:\n    bool isValid(string s) {\n        // Return true if brackets are valid, else false\n        \n    }\n};`,
      java: `class Solution {\n    public boolean isValid(String s) {\n        // Return true if brackets are valid, else false\n        return false;\n    }\n}`,
      javascript: `/**\n * @param {string} s\n * @return {boolean}\n */\nvar isValid = function(s) {\n    // Return true or false\n    \n};`
    }
  },
  'Longest Common Prefix': {
    methodName: 'longestCommonPrefix',
    params: [{ name: 'strs', type: 'string[]' }],
    returnType: 'string',
    paramHint: 'strs: string[]',
    starterCode: {
      python: `class Solution:\n    def longestCommonPrefix(self, strs: List[str]) -> str:\n        # Return longest common prefix (or "" if none)\n        `,
      cpp: `class Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        // Return longest common prefix (or "" if none)\n        \n    }\n};`,
      java: `class Solution {\n    public String longestCommonPrefix(String[] strs) {\n        // Return longest common prefix (or "" if none)\n        return "";\n    }\n}`,
      javascript: `/**\n * @param {string[]} strs\n * @return {string}\n */\nvar longestCommonPrefix = function(strs) {\n    // Return longest common prefix (or "" if none)\n    \n};`
    }
  },
  'Count Character Frequency': {
    methodName: 'countFrequency',
    params: [{ name: 's', type: 'string' }],
    returnType: 'map<char,int>',
    paramHint: 's: string',
    starterCode: {
      python: `class Solution:\n    def countFrequency(self, s: str) -> Dict[str, int]:\n        # Return character frequency dictionary (sorted keys emitted automatically)\n        `,
      cpp: `class Solution {\npublic:\n    map<char, int> countFrequency(string s) {\n        // Return ordered map of char -> frequency\n        \n    }\n};`,
      java: `class Solution {\n    public Map<Character, Integer> countFrequency(String s) {\n        // Return TreeMap/Map of Character -> Integer count\n        return new TreeMap<>();\n    }\n}`,
      javascript: `/**\n * @param {string} s\n * @return {Record<string, number>}\n */\nvar countFrequency = function(s) {\n    // Return object mapping character -> frequency\n    \n};`
    }
  },
  'Median of Two Sorted Arrays': {
    methodName: 'findMedianSortedArrays',
    params: [{ name: 'nums1', type: 'int[]' }, { name: 'nums2', type: 'int[]' }],
    returnType: 'double',
    paramHint: 'nums1: int[], nums2: int[]',
    starterCode: {
      python: `class Solution:\n    def findMedianSortedArrays(self, nums1: List[int], nums2: List[int]) -> float:\n        # Return median as float\n        `,
      cpp: `class Solution {\npublic:\n    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {\n        // Return median as double\n        \n    }\n};`,
      java: `class Solution {\n    public double findMedianSortedArrays(int[] nums1, int[] nums2) {\n        // Return median as double\n        return 0.0;\n    }\n}`,
      javascript: `/**\n * @param {number[]} nums1\n * @param {number[]} nums2\n * @return {number}\n */\nvar findMedianSortedArrays = function(nums1, nums2) {\n    // Return median number\n    \n};`
    }
  },
  'Trapping Rain Water': {
    methodName: 'trap',
    params: [{ name: 'height', type: 'int[]' }],
    returnType: 'int',
    paramHint: 'height: int[]',
    starterCode: {
      python: `class Solution:\n    def trap(self, height: List[int]) -> int:\n        # Return total trapped rain water units\n        `,
      cpp: `class Solution {\npublic:\n    int trap(vector<int>& height) {\n        // Return total trapped rain water units\n        \n    }\n};`,
      java: `class Solution {\n    public int trap(int[] height) {\n        // Return total trapped rain water units\n        return 0;\n    }\n}`,
      javascript: `/**\n * @param {number[]} height\n * @return {number}\n */\nvar trap = function(height) {\n    // Return total trapped rain water units\n    \n};`
    }
  }
};

function hasStarterCode(starterCode) {
  if (!starterCode || typeof starterCode !== 'object') return false;
  return Boolean(starterCode.python || starterCode.cpp || starterCode.java || starterCode.javascript);
}

function getSpecForQuestion(title) {
  if (!title) return null;
  if (PROBLEM_SPECS[title]) return PROBLEM_SPECS[title];
  const lower = String(title).trim().toLowerCase();
  const key = Object.keys(PROBLEM_SPECS).find(k => k.toLowerCase() === lower);
  return key ? PROBLEM_SPECS[key] : null;
}

function getStarterCodeForQuestion(title, existingStarter = null, executionSpec = null) {
  if (hasStarterCode(existingStarter)) return existingStarter;
  if (executionSpec) {
    const built = buildStarterCodeFromSpec(executionSpec);
    if (built) return built;
  }
  const spec = getSpecForQuestion(title);
  if (spec) return { ...spec.starterCode };
  return {
    python: 'class Solution:\n    def solve(self):\n        pass\n',
    cpp: 'class Solution {\npublic:\n    void solve() {\n        \n    }\n};',
    java: 'class Solution {\n    public void solve() {\n        \n    }\n}',
    javascript: 'var solve = function() {\n    \n};'
  };
}

function isStandaloneProgram(language, code) {
  const src = String(code || '');
  if (language === 'cpp') {
    return /\bint\s+main\s*\(/.test(src) || /\bvoid\s+main\s*\(/.test(src);
  }
  if (language === 'java') {
    return /\bpublic\s+class\s+Main\b/.test(src) || /\bpublic\s+static\s+void\s+main\s*\(/.test(src);
  }
  if (language === 'python') {
    return /\b(?:input|sys\.stdin)\b/.test(src) && !/class\s+Solution\b/.test(src);
  }
  if (language === 'javascript') {
    return /\bfs\.readFileSync\s*\(\s*0/.test(src) || /\bprocess\.stdin\b/.test(src);
  }
  return false;
}

const RET_MARKER = '__PREPAI_RET__';

function buildPythonHarness(spec, userCode) {
  const method = spec.methodName;
  const helper = `
import sys, json, re, math, heapq, bisect
from typing import List, Dict, Optional, Tuple
from collections import *

${userCode}

def __prepai_strip_string(raw):
    s = raw.rstrip('\\r\\n')
    m = re.match(r'^\\s*[a-zA-Z_]\\w*\\s*=\\s*(.+)$', s, re.S)
    if m:
        s = m.group(1).strip()
    if (len(s) >= 2 and ((s[0] == '"' and s[-1] == '"') or (s[0] == "'" and s[-1] == "'"))):
        try:
            return json.loads(s if s[0] == '"' else '"' + s[1:-1].replace('"', '\\\\"') + '"')
        except Exception:
            return s[1:-1]
    return s

def __prepai_parse_array(raw):
    text = raw.strip()
    m = re.search(r'(\\[[^\\]]*\\])', text)
    if m:
        return json.loads(m.group(1))
    lines = [l.strip() for l in text.splitlines() if l.strip()]
    if len(lines) >= 2 and lines[0].lstrip('-').isdigit():
        vals = [int(x) for x in ' '.join(lines[1:]).split()]
        return vals[:int(lines[0])]
    return [int(x) for x in re.split(r'[\\s,]+', text) if x]

def __prepai_invoke():
    raw = sys.stdin.read()
    sol = Solution()
    fn = getattr(sol, ${JSON.stringify(method)}, None)
    if fn is None and ${JSON.stringify(method)} in globals():
        fn = globals()[${JSON.stringify(method)}]
    mname = ${JSON.stringify(method)}
    lines = [l for l in raw.splitlines()]
    non_empty = [l.strip() for l in lines if l.strip()]

    if mname in ('reverseString', 'isPalindrome', 'isValid', 'countFrequency'):
        arg = __prepai_strip_string(raw)
        res = fn(arg)
    elif mname == 'findMax' or mname == 'trap':
        nums = __prepai_parse_array(raw)
        res = fn(nums)
    elif mname == 'fizzBuzz':
        m = re.search(r'-?\\d+', raw)
        res = fn(int(m.group(0)) if m else 0)
    elif mname == 'twoSum':
        nums_m = re.search(r'\\[[^\\]]*\\]', raw)
        if nums_m:
            nums = json.loads(nums_m.group(0))
            rest = raw[nums_m.end():]
            t_m = re.search(r'-?\\d+', rest)
            target = int(t_m.group(0)) if t_m else 0
        else:
            nums = [int(x) for x in non_empty[1].split()] if len(non_empty) >= 2 else []
            target = int(non_empty[-1]) if len(non_empty) >= 3 else 0
        res = fn(nums, target)
    elif mname == 'longestCommonPrefix':
        arr_m = re.search(r'(\\[[^\\]]*\\])', raw, re.S)
        if arr_m:
            strs = json.loads(arr_m.group(1))
        elif non_empty and non_empty[0].isdigit():
            n = int(non_empty[0])
            strs = non_empty[1:1+n]
        else:
            strs = non_empty
        res = fn(strs)
    elif mname == 'findMedianSortedArrays':
        arrs = re.findall(r'\\[[^\\]]*\\]', raw)
        if len(arrs) >= 2:
            a1, a2 = json.loads(arrs[0]), json.loads(arrs[1])
        else:
            tokens = [int(x) for x in raw.split()]
            idx = 0
            n1 = tokens[idx] if idx < len(tokens) else 0; idx += 1
            a1 = tokens[idx:idx+n1]; idx += n1
            n2 = tokens[idx] if idx < len(tokens) else 0; idx += 1
            a2 = tokens[idx:idx+n2]
        res = fn(a1, a2)
    else:
        res = fn()

    if isinstance(res, bool):
        out = 'true' if res else 'false'
    elif isinstance(res, float):
        out = f'{res:.1f}'
    elif isinstance(res, dict):
        out = '\\n'.join(f'{k} {v}' for k, v in sorted(res.items()))
    elif isinstance(res, list):
        if mname == 'fizzBuzz':
            out = '\\n'.join(str(x) for x in res)
        else:
            out = ' '.join(str(x) for x in res)
    elif res is None:
        out = ''
    else:
        out = str(res)

    sys.stdout.write('\\n${RET_MARKER}\\n' + out)

__prepai_invoke()
`;
  return helper;
}

function buildJsHarness(spec, userCode) {
  const method = spec.methodName;
  return `
const fs = require('fs');
${userCode}

(function __prepai_invoke() {
  const raw = fs.readFileSync(0, 'utf-8');
  const mname = ${JSON.stringify(method)};
  const fn = typeof globalThis[mname] === 'function'
    ? globalThis[mname]
    : (typeof eval(mname) === 'function' ? eval(mname) : null);
  if (!fn) throw new Error('Function ' + mname + ' is not defined.');

  function stripString(input) {
    let s = input.replace(/\\r?\\n$/, '');
    const assign = s.match(/^\\s*[a-zA-Z_]\\w*\\s*=\\s*([\\s\\S]+)$/);
    if (assign) s = assign[1].trim();
    if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
      try { return JSON.parse(s.startsWith('"') ? s : '"' + s.slice(1, -1).replace(/"/g, '\\\\"') + '"'); }
      catch (e) { return s.slice(1, -1); }
    }
    return s;
  }

  function parseArray(input) {
    const m = input.match(/\\[[^\\]]*\\]/);
    if (m) return JSON.parse(m[0]);
    const lines = input.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean);
    if (lines.length >= 2 && /^-?\\d+$/.test(lines[0])) {
      const n = parseInt(lines[0], 10);
      return lines.slice(1).join(' ').split(/\\s+/).filter(Boolean).slice(0, n).map(Number);
    }
    return input.trim().split(/[\\s,]+/).filter(Boolean).map(Number);
  }

  const lines = raw.split(/\\r?\\n/).map(l => l.trim()).filter(Boolean);
  let res;
  if (['reverseString', 'isPalindrome', 'isValid', 'countFrequency'].includes(mname)) {
    res = fn(stripString(raw));
  } else if (mname === 'findMax' || mname === 'trap') {
    res = fn(parseArray(raw));
  } else if (mname === 'fizzBuzz') {
    const m = raw.match(/-?\\d+/);
    res = fn(m ? parseInt(m[0], 10) : 0);
  } else if (mname === 'twoSum') {
    const numsM = raw.match(/\\[[^\\]]*\\]/);
    let nums = [], target = 0;
    if (numsM) {
      nums = JSON.parse(numsM[0]);
      const rest = raw.slice(numsM.index + numsM[0].length);
      const tM = rest.match(/-?\\d+/);
      target = tM ? parseInt(tM[0], 10) : 0;
    } else {
      nums = (lines[1] || '').split(/\\s+/).filter(Boolean).map(Number);
      target = parseInt(lines[lines.length - 1] || '0', 10);
    }
    res = fn(nums, target);
  } else if (mname === 'longestCommonPrefix') {
    const arrM = raw.match(/\\[[^\\]]*\\]/s);
    let strs;
    if (arrM) strs = JSON.parse(arrM[0]);
    else if (lines.length && /^\\d+$/.test(lines[0])) strs = lines.slice(1, 1 + parseInt(lines[0], 10));
    else strs = lines;
    res = fn(strs);
  } else if (mname === 'findMedianSortedArrays') {
    const arrs = raw.match(/\\[[^\\]]*\\]/g);
    let a1 = [], a2 = [];
    if (arrs && arrs.length >= 2) {
      a1 = JSON.parse(arrs[0]);
      a2 = JSON.parse(arrs[1]);
    } else {
      const tok = raw.trim().split(/\\s+/).filter(Boolean).map(Number);
      let idx = 0;
      const n1 = tok[idx++] || 0;
      a1 = tok.slice(idx, idx + n1); idx += n1;
      const n2 = tok[idx++] || 0;
      a2 = tok.slice(idx, idx + n2);
    }
    res = fn(a1, a2);
  }

  let out;
  if (typeof res === 'boolean') out = res ? 'true' : 'false';
  else if (typeof res === 'number' && mname === 'findMedianSortedArrays') out = Number(res).toFixed(1);
  else if (Array.isArray(res)) out = mname === 'fizzBuzz' ? res.join('\\n') : res.join(' ');
  else if (res && typeof res === 'object') {
    const entries = res instanceof Map ? Array.from(res.entries()) : Object.entries(res);
    entries.sort((a, b) => String(a[0]).localeCompare(String(b[0])));
    out = entries.map(([k, v]) => k + ' ' + v).join('\\n');
  } else if (res === null || res === undefined) out = '';
  else out = String(res);

  process.stdout.write('\\n${RET_MARKER}\\n' + out);
})();
`;
}

function buildCppHarness(spec, userCode) {
  const mname = spec.methodName;
  let invokeBody = '';
  if (mname === 'reverseString' || mname === 'isPalindrome' || mname === 'isValid' || mname === 'countFrequency') {
    const retAction = mname === 'reverseString'
      ? 'auto res = sol.' + mname + '(s);\n    cout << "\\n' + RET_MARKER + '\\n" << res;'
      : (mname === 'countFrequency'
        ? 'auto res = sol.countFrequency(s);\n    cout << "\\n' + RET_MARKER + '\\n";\n    bool first = true;\n    for (auto& kv : res) { if (!first) cout << "\\n"; first = false; cout << kv.first << " " << kv.second; }'
        : 'bool res = sol.' + mname + '(s);\n    cout << "\\n' + RET_MARKER + '\\n" << (res ? "true" : "false");');
    invokeBody = `
    string s = prepai_strip_string(raw);
    ${retAction}
    `;
  } else if (mname === 'findMax' || mname === 'trap') {
    invokeBody = `
    vector<int> nums = prepai_parse_first_int_array(raw);
    auto res = sol.${mname}(nums);
    cout << "\\n${RET_MARKER}\\n" << res;
    `;
  } else if (mname === 'fizzBuzz') {
    invokeBody = `
    int n = prepai_first_int(raw);
    auto res = sol.fizzBuzz(n);
    cout << "\\n${RET_MARKER}\\n";
    for (size_t i = 0; i < res.size(); ++i) { if (i) cout << "\\n"; cout << res[i]; }
    `;
  } else if (mname === 'twoSum') {
    invokeBody = `
    auto nums = prepai_parse_first_int_array(raw);
    int target = prepai_parse_target_after_array(raw);
    auto res = sol.twoSum(nums, target);
    cout << "\\n${RET_MARKER}\\n";
    for (size_t i = 0; i < res.size(); ++i) { if (i) cout << " "; cout << res[i]; }
    `;
  } else if (mname === 'longestCommonPrefix') {
    invokeBody = `
    auto strs = prepai_parse_str_array(raw);
    auto res = sol.longestCommonPrefix(strs);
    cout << "\\n${RET_MARKER}\\n" << res;
    `;
  } else if (mname === 'findMedianSortedArrays') {
    invokeBody = `
    auto pairArr = prepai_parse_two_int_arrays(raw);
    double med = sol.findMedianSortedArrays(pairArr.first, pairArr.second);
    cout << "\\n${RET_MARKER}\\n" << fixed << setprecision(1) << med;
    `;
  }

  return `
#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>
#include <map>
#include <set>
#include <stack>
#include <queue>
#include <sstream>
#include <iomanip>
#include <climits>
#include <cmath>
using namespace std;

${userCode}

static string prepai_trim(const string& s) {
    size_t a = s.find_first_not_of(" \\t\\r\\n");
    if (a == string::npos) return "";
    size_t b = s.find_last_not_of(" \\t\\r\\n");
    return s.substr(a, b - a + 1);
}

static string prepai_strip_string(const string& raw) {
    string s = raw;
    while (!s.empty() && (s.back() == '\\n' || s.back() == '\\r')) s.pop_back();
    size_t eq = s.find('=');
    if (eq != string::npos) {
        string lhs = prepai_trim(s.substr(0, eq));
        bool isIdent = !lhs.empty() && all_of(lhs.begin(), lhs.end(), [](unsigned char c){ return isalnum(c) || c == '_'; });
        if (isIdent) s = prepai_trim(s.substr(eq + 1));
    }
    if (s.size() >= 2 && ((s.front() == '"' && s.back() == '"') || (s.front() == '\\'' && s.back() == '\\''))) {
        return s.substr(1, s.size() - 2);
    }
    return s;
}

static vector<int> prepai_ints_in_str(const string& s) {
    vector<int> out;
    size_t i = 0;
    while (i < s.size()) {
        if (s[i] == '-' || isdigit((unsigned char)s[i])) {
            if (s[i] == '-' && (i + 1 >= s.size() || !isdigit((unsigned char)s[i + 1]))) { ++i; continue; }
            size_t j = i + (s[i] == '-' ? 1 : 0);
            while (j < s.size() && isdigit((unsigned char)s[j])) ++j;
            out.push_back(stoi(s.substr(i, j - i)));
            i = j;
        } else ++i;
    }
    return out;
}

static int prepai_first_int(const string& raw) {
    auto v = prepai_ints_in_str(raw);
    return v.empty() ? 0 : v[0];
}

static vector<int> prepai_parse_first_int_array(const string& raw) {
    size_t l = raw.find('['), r = raw.find(']');
    if (l != string::npos && r != string::npos && r > l) {
        return prepai_ints_in_str(raw.substr(l + 1, r - l - 1));
    }
    stringstream ss(raw);
    string line;
    vector<string> lines;
    while (getline(ss, line)) {
        string t = prepai_trim(line);
        if (!t.empty()) lines.push_back(t);
    }
    if (lines.size() >= 2) {
        int n = stoi(lines[0]);
        auto vals = prepai_ints_in_str(lines[1]);
        if ((int)vals.size() > n) vals.resize(n);
        return vals;
    }
    return prepai_ints_in_str(raw);
}

static int prepai_parse_target_after_array(const string& raw) {
    size_t r = raw.find(']');
    if (r != string::npos) {
        auto tail = prepai_ints_in_str(raw.substr(r + 1));
        return tail.empty() ? 0 : tail[0];
    }
    auto all = prepai_ints_in_str(raw);
    return all.empty() ? 0 : all.back();
}

static pair<vector<int>, vector<int>> prepai_parse_two_int_arrays(const string& raw) {
    size_t l1 = raw.find('['), r1 = raw.find(']');
    if (l1 != string::npos && r1 != string::npos) {
        size_t l2 = raw.find('[', r1 + 1), r2 = raw.find(']', r1 + 1);
        if (l2 != string::npos && r2 != string::npos) {
            return { prepai_ints_in_str(raw.substr(l1 + 1, r1 - l1 - 1)), prepai_ints_in_str(raw.substr(l2 + 1, r2 - l2 - 1)) };
        }
    }
    auto tok = prepai_ints_in_str(raw);
    size_t idx = 0;
    int n1 = idx < tok.size() ? tok[idx++] : 0;
    vector<int> a1;
    for (int i = 0; i < n1 && idx < tok.size(); ++i) a1.push_back(tok[idx++]);
    int n2 = idx < tok.size() ? tok[idx++] : 0;
    vector<int> a2;
    for (int i = 0; i < n2 && idx < tok.size(); ++i) a2.push_back(tok[idx++]);
    return {a1, a2};
}

static vector<string> prepai_parse_str_array(const string& raw) {
    vector<string> out;
    size_t l = raw.find('['), r = raw.rfind(']');
    if (l != string::npos && r != string::npos && r > l) {
        string sub = raw.substr(l + 1, r - l - 1);
        for (size_t i = 0; i < sub.size(); ++i) {
            if (sub[i] == '"') {
                size_t j = sub.find('"', i + 1);
                if (j != string::npos) { out.push_back(sub.substr(i + 1, j - i - 1)); i = j; }
            }
        }
        return out;
    }
    stringstream ss(raw);
    string line;
    vector<string> lines;
    while (getline(ss, line)) {
        string t = prepai_trim(line);
        if (!t.empty()) lines.push_back(t);
    }
    if (!lines.empty() && all_of(lines[0].begin(), lines[0].end(), ::isdigit)) {
        int n = stoi(lines[0]);
        for (int i = 1; i <= n && i < (int)lines.size(); ++i) out.push_back(lines[i]);
        return out;
    }
    return lines;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string raw((istreambuf_iterator<char>(cin)), istreambuf_iterator<char>());
    Solution sol;
    ${invokeBody}
    return 0;
}
`;
}

function buildJavaHarness(spec, userCode) {
  const mname = spec.methodName;
  let invokeBody = '';
  if (mname === 'reverseString') {
    invokeBody = 'out = sol.reverseString(stripString(raw));';
  } else if (mname === 'isPalindrome' || mname === 'isValid') {
    invokeBody = `out = sol.${mname}(stripString(raw)) ? "true" : "false";`;
  } else if (mname === 'countFrequency') {
    invokeBody = `
      Map<Character, Integer> freq = new TreeMap<>(sol.countFrequency(stripString(raw)));
      StringBuilder fb = new StringBuilder();
      for (Map.Entry<Character, Integer> e : freq.entrySet()) {
        if (fb.length() > 0) fb.append("\\n");
        fb.append(e.getKey()).append(" ").append(e.getValue());
      }
      out = fb.toString();
    `;
  } else if (mname === 'findMax' || mname === 'trap') {
    invokeBody = `out = String.valueOf(sol.${mname}(parseFirstIntArray(raw)));`;
  } else if (mname === 'fizzBuzz') {
    invokeBody = `
      List<String> res = sol.fizzBuzz(firstInt(raw));
      out = String.join("\\n", res);
    `;
  } else if (mname === 'twoSum') {
    invokeBody = `
      int[] nums = parseFirstIntArray(raw);
      int target = parseTargetAfterArray(raw);
      int[] res = sol.twoSum(nums, target);
      StringBuilder tb = new StringBuilder();
      for (int i = 0; i < res.length; i++) {
        if (i > 0) tb.append(" ");
        tb.append(res[i]);
      }
      out = tb.toString();
    `;
  } else if (mname === 'longestCommonPrefix') {
    invokeBody = `out = sol.longestCommonPrefix(parseStrArray(raw));`;
  } else if (mname === 'findMedianSortedArrays') {
    invokeBody = `
      int[][] pair = parseTwoIntArrays(raw);
      double med = sol.findMedianSortedArrays(pair[0], pair[1]);
      out = String.format(java.util.Locale.US, "%.1f", med);
    `;
  }

  return `
import java.util.*;
import java.io.*;
import java.util.regex.*;

${userCode}

public class Main {
  static String stripString(String raw) {
    String s = raw.replaceFirst("[\\\\r\\\\n]+$", "");
    Matcher m = Pattern.compile("^\\\\s*[a-zA-Z_]\\\\w*\\\\s*=\\\\s*([\\\\s\\\\S]+)$").matcher(s);
    if (m.find()) s = m.group(1).trim();
    if (s.length() >= 2 && ((s.startsWith("\\"") && s.endsWith("\\"")) || (s.startsWith("'") && s.endsWith("'")))) {
      return s.substring(1, s.length() - 1);
    }
    return s;
  }

  static List<Integer> intsInStr(String s) {
    List<Integer> list = new ArrayList<>();
    Matcher m = Pattern.compile("-?\\\\d+").matcher(s);
    while (m.find()) list.add(Integer.parseInt(m.group()));
    return list;
  }

  static int firstInt(String raw) {
    List<Integer> v = intsInStr(raw);
    return v.isEmpty() ? 0 : v.get(0);
  }

  static int[] toIntArray(List<Integer> list) {
    int[] arr = new int[list.size()];
    for (int i = 0; i < list.size(); i++) arr[i] = list.get(i);
    return arr;
  }

  static int[] parseFirstIntArray(String raw) {
    int l = raw.indexOf('['), r = raw.indexOf(']');
    if (l >= 0 && r > l) return toIntArray(intsInStr(raw.substring(l + 1, r)));
    String[] lines = raw.trim().split("\\\\R+");
    if (lines.length >= 2) {
      int n = Integer.parseInt(lines[0].trim());
      List<Integer> vals = intsInStr(lines[1]);
      if (vals.size() > n) vals = vals.subList(0, n);
      return toIntArray(vals);
    }
    return toIntArray(intsInStr(raw));
  }

  static int parseTargetAfterArray(String raw) {
    int r = raw.indexOf(']');
    if (r >= 0) {
      List<Integer> tail = intsInStr(raw.substring(r + 1));
      return tail.isEmpty() ? 0 : tail.get(0);
    }
    List<Integer> all = intsInStr(raw);
    return all.isEmpty() ? 0 : all.get(all.size() - 1);
  }

  static int[][] parseTwoIntArrays(String raw) {
    int l1 = raw.indexOf('['), r1 = raw.indexOf(']');
    if (l1 >= 0 && r1 > l1) {
      int l2 = raw.indexOf('[', r1 + 1), r2 = raw.indexOf(']', r1 + 1);
      if (l2 >= 0 && r2 > l2) {
        return new int[][] {
          toIntArray(intsInStr(raw.substring(l1 + 1, r1))),
          toIntArray(intsInStr(raw.substring(l2 + 1, r2)))
        };
      }
    }
    List<Integer> tok = intsInStr(raw);
    int idx = 0;
    int n1 = idx < tok.size() ? tok.get(idx++) : 0;
    int[] a1 = new int[Math.min(n1, Math.max(0, tok.size() - idx))];
    for (int i = 0; i < a1.length; i++) a1[i] = tok.get(idx++);
    int n2 = idx < tok.size() ? tok.get(idx++) : 0;
    int[] a2 = new int[Math.min(n2, Math.max(0, tok.size() - idx))];
    for (int i = 0; i < a2.length; i++) a2[i] = tok.get(idx++);
    return new int[][] { a1, a2 };
  }

  static String[] parseStrArray(String raw) {
    int l = raw.indexOf('['), r = raw.lastIndexOf(']');
    if (l >= 0 && r > l) {
      List<String> list = new ArrayList<>();
      Matcher m = Pattern.compile("\\"([^\\"]*)\\"").matcher(raw.substring(l + 1, r));
      while (m.find()) list.add(m.group(1));
      return list.toArray(new String[0]);
    }
    String[] rawLines = raw.trim().split("\\\\R+");
    if (rawLines.length > 0 && rawLines[0].trim().matches("\\\\d+")) {
      int n = Integer.parseInt(rawLines[0].trim());
      List<String> list = new ArrayList<>();
      for (int i = 1; i <= n && i < rawLines.length; i++) list.add(rawLines[i].trim());
      return list.toArray(new String[0]);
    }
    return Arrays.stream(rawLines).map(String::trim).filter(s -> !s.isEmpty()).toArray(String[]::new);
  }

  public static void main(String[] args) throws Exception {
    byte[] buf = System.in.readAllBytes();
    String raw = new String(buf, java.nio.charset.StandardCharsets.UTF_8);
    Solution sol = new Solution();
    String out = "";
    ${invokeBody}
    System.out.print("\\n${RET_MARKER}\\n" + (out == null ? "" : out));
  }
}
`;
}

function wrapCodeForQuestion(questionTitle, language, userCode, executionSpec = null) {
  if (isStandaloneProgram(language, userCode)) {
    return { wrappedCode: userCode, isHarnessWrapped: false };
  }

  if (executionSpec) {
    const universalWrapped = wrapWithUniversalHarness(executionSpec, language, userCode);
    if (universalWrapped) {
      return { wrappedCode: universalWrapped, isHarnessWrapped: true };
    }
  }

  const spec = getSpecForQuestion(questionTitle);
  if (!spec) {
    return { wrappedCode: userCode, isHarnessWrapped: false };
  }

  if (language === 'python') return { wrappedCode: buildPythonHarness(spec, userCode), isHarnessWrapped: true };
  if (language === 'javascript') return { wrappedCode: buildJsHarness(spec, userCode), isHarnessWrapped: true };
  if (language === 'cpp') return { wrappedCode: buildCppHarness(spec, userCode), isHarnessWrapped: true };
  if (language === 'java') return { wrappedCode: buildJavaHarness(spec, userCode), isHarnessWrapped: true };

  return { wrappedCode: userCode, isHarnessWrapped: false };
}

function splitHarnessOutput(rawStdout, isHarnessWrapped) {
  const text = String(rawStdout || '');
  if (!isHarnessWrapped) {
    return { debugStdout: '', returnOutput: text };
  }
  const markerToken = `\n${RET_MARKER}\n`;
  const idx = text.lastIndexOf(markerToken);
  if (idx !== -1) {
    return {
      debugStdout: text.slice(0, idx).trimEnd(),
      returnOutput: text.slice(idx + markerToken.length)
    };
  }
  const altIdx = text.lastIndexOf(RET_MARKER);
  if (altIdx !== -1) {
    return {
      debugStdout: text.slice(0, altIdx).trimEnd(),
      returnOutput: text.slice(altIdx + RET_MARKER.length).replace(/^\r?\n/, '')
    };
  }
  return { debugStdout: '', returnOutput: text };
}

module.exports = {
  PROBLEM_SPECS,
  RET_MARKER,
  getSpecForQuestion,
  getStarterCodeForQuestion,
  isStandaloneProgram,
  wrapCodeForQuestion,
  splitHarnessOutput
};
