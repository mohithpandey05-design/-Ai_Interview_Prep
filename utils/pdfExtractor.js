/**
 * Shared PDF Text Extraction Utility
 * Compatible with pdf-parse v2 (`PDFParse` class).
 * Fails loudly on scanned/empty/invalid PDFs instead of decoding raw binary streams.
 */
const { PDFParse } = require('pdf-parse');

function normalizeExtractedText(rawText) {
  return String(rawText || '')
    .replace(/\uFB01/g, 'fi')
    .replace(/\uFB02/g, 'fl')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\r\n?/g, '\n')
    // Keep \t so pdf-parse column separations remain detectable for contact extraction.
    .replace(/[ \f\v]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/**
 * Extract readable text from an uploaded PDF Buffer using pdf-parse v2.
 * Throws a descriptive Error if the buffer is not a readable text PDF.
 */
async function extractTextFromPdfBuffer(dataBuffer) {
  if (!Buffer.isBuffer(dataBuffer) || dataBuffer.length === 0) {
    throw new Error('Uploaded file is empty.');
  }

  const headerSlice = dataBuffer.subarray(0, 1024).toString('latin1');
  if (!headerSlice.includes('%PDF-')) {
    throw new Error('Uploaded file is not a valid PDF document.');
  }

  const parser = new PDFParse({ data: dataBuffer });
  try {
    const result = await parser.getText({ pageJoiner: '' });
    const cleaned = normalizeExtractedText(result ? result.text : '');
    const readableChars = cleaned.replace(/\s+/g, '');

    if (readableChars.length < 20) {
      throw new Error(
        'Could not extract readable text from this PDF. Please upload a text-based PDF (scanned image-only or locked PDFs are not supported).'
      );
    }

    return cleaned;
  } catch (err) {
    if (err && /Password/i.test(err.name || err.message || '')) {
      throw new Error('This PDF is password-protected. Please upload an unlocked text-based PDF.');
    }
    if (err && err.message && err.message.startsWith('Could not extract readable text')) {
      throw err;
    }
    throw new Error('Unable to parse PDF text cleanly. Please re-export as a standard text-based PDF and try again.');
  } finally {
    await parser.destroy().catch(() => {});
  }
}

module.exports = {
  extractTextFromPdfBuffer,
  normalizeExtractedText
};
