/**
 * Candidate Name Validation Utility
 * Validates candidate full names so raw PDF artifacts, resume section titles,
 * emails, phone numbers, URLs, and generic role headers are never used as names.
 */

const SUBSTRING_WEB_TERMS = [
  'http://', 'https://', 'www.', '%pdf', 'pdf-',
  '.com', '.org', '.net', '.edu', '.in', '.io', '.dev',
  '.pdf', '.doc', '.docx', '.txt', '.rtf', '.png', '.jpg', '.jpeg',
  'linkedin', 'github', 'bit.ly'
];

// Checked at word boundaries (\b...\b) so real names like "Gita" aren't blocked by "git".
const WORD_BOUNDARY_INVALID_TERMS = [
  'pdf', 'obj', 'endobj', 'stream', 'xref', 'trailer', 'startxref', 'catalog', 'pages', 'root',
  'resume', 'curriculum vitae', 'curriculum', 'vitae', 'cv', 'profile',
  'personal information', 'personal info', 'contact', 'education', 'skills', 'technical skills',
  'experience', 'work experience', 'work history', 'projects', 'summary', 'objective',
  'declaration', 'certifications', 'certificates', 'hobbies', 'languages', 'engineer',
  'developer', 'intern', 'internship', 'candidate', 'student', 'full stack', 'backend', 'frontend',
  'b.tech', 'btech', 'bachelor', 'master', 'computer science', 'university', 'college', 'school',
  'institute', 'academy', 'overview', 'management', 'science', 'engineering', 'page', 'address',
  'details', 'synopsis', 'academic', 'qualification', 'qualifications', 'background',
  'achievements', 'references', 'information', 'personal', 'honors', 'awards',
  'publication', 'publications', 'coursework', 'india', 'usa', 'united states'
];

function isValidCandidateName(name) {
  if (!name || typeof name !== 'string') return false;

  const trimmed = name.trim();
  if (trimmed.length < 2 || trimmed.length > 60) return false;
  if (!/[a-zA-Z]{2,}/.test(trimmed)) return false;
  if (/[%\/\\\[\]\(\)\{\}<>=+\*^\$#@!\?;:_~\|]/.test(trimmed)) return false;
  if (/\d/.test(trimmed)) return false;

  const lower = trimmed.toLowerCase();
  for (const term of SUBSTRING_WEB_TERMS) {
    if (lower.includes(term)) return false;
  }

  for (const term of WORD_BOUNDARY_INVALID_TERMS) {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    if (new RegExp(`\\b${escaped}\\b`, 'i').test(lower)) {
      return false;
    }
  }

  if (!/^[a-zA-Z\s.'-]+$/.test(trimmed)) return false;

  const words = trimmed.split(/\s+/).filter(Boolean);
  if (words.length < 1 || words.length > 5) return false;

  return true;
}

/**
 * Extract candidate name strictly from header lines before the first resume body section.
 */
function extractCandidateNameFromText(resumeText) {
  if (!resumeText || typeof resumeText !== 'string') return '';

  const bodyHeadingRe = /^(?:professional\s+)?(?:summary|profile|about(?:\s+me)?|objective|education|academics|skills|technical\s+skills|experience|work\s+experience|projects|certifications|achievements):?$/i;
  const lines = resumeText.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i];
    if (i > 0 && bodyHeadingRe.test(line)) break;

    // Handle side-by-side header lines (e.g. "Jane Doe\t+91 ... | jane@email.com").
    const segments = line.split(/\t+|\s*\|\s*|\s*•\s*|\s{3,}/);
    for (const seg of segments) {
      const candidate = seg.trim();
      if (!candidate || candidate.includes('@') || /https?:\/\//i.test(candidate) || /\d/.test(candidate)) {
        continue;
      }
      if (isValidCandidateName(candidate)) {
        return candidate;
      }
    }
  }

  return '';
}

module.exports = {
  isValidCandidateName,
  extractCandidateNameFromText
};
