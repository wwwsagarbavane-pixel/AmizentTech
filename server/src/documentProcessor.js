import { PDFParse } from 'pdf-parse';

const MAX_FILE_BYTES = 5 * 1024 * 1024; // 5 MB cap for low memory usage

/**
 * Splits extracted document text into overlapping semantic chunks (~650 chars)
 * so only relevant snippets are ever retrieved and sent to Gemini.
 */
export function chunkDocumentText(rawText, { chunkSize = 650, overlap = 100 } = {}) {
  const clean = String(rawText || '')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  if (!clean) return [];

  const paragraphs = clean.split(/\n\n+/);
  const chunks = [];
  let buffer = '';

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) continue;

    if (buffer && buffer.length + trimmed.length + 2 > chunkSize) {
      chunks.push(buffer.trim());
      const tail = buffer.slice(Math.max(0, buffer.length - overlap));
      buffer = `${tail}\n\n${trimmed}`;
    } else {
      buffer = buffer ? `${buffer}\n\n${trimmed}` : trimmed;
    }

    while (buffer.length > chunkSize + 150) {
      chunks.push(buffer.slice(0, chunkSize).trim());
      buffer = buffer.slice(chunkSize - overlap).trim();
    }
  }

  if (buffer.trim()) {
    chunks.push(buffer.trim());
  }

  return chunks;
}

export async function extractDocumentText({ filename, base64Data, mimeType }) {
  if (!filename || !base64Data) {
    return { ok: false, status: 400, error: 'Filename and base64 file content are required.' };
  }

  const buffer = Buffer.from(base64Data, 'base64');
  if (buffer.length === 0) {
    return { ok: false, status: 400, error: 'Uploaded file is empty.' };
  }
  if (buffer.length > MAX_FILE_BYTES) {
    return { ok: false, status: 413, error: 'File exceeds the 5 MB lightweight upload limit.' };
  }

  const lower = filename.toLowerCase();
  const isPdf = lower.endsWith('.pdf') || mimeType === 'application/pdf';

  if (isPdf) {
    const parser = new PDFParse({ data: buffer });
    try {
      const parsed = await parser.getText();
      const text = (parsed?.text || '').trim();
      if (!text) {
        return { ok: false, status: 422, error: 'No readable text found inside the uploaded PDF.' };
      }
      return { ok: true, text, fileType: 'pdf' };
    } catch {
      return { ok: false, status: 422, error: 'Could not parse PDF file. Ensure it is not password-protected or corrupted.' };
    } finally {
      await parser.destroy?.();
    }
  }

  if (/\.(txt|md|csv|json)$/i.test(lower) || /^text\//.test(mimeType || '')) {
    return { ok: true, text: buffer.toString('utf8'), fileType: lower.split('.').pop() || 'txt' };
  }

  return {
    ok: false,
    status: 415,
    error: 'Unsupported file type. Upload PDF, TXT, MD, CSV, or JSON.'
  };
}
