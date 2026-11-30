/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
const fs = require('fs');
const path = require('path');
const https = require('https');
const Zhang_pool = require('../config/db');
const { Zhang_ok, Zhang_err } = require('../config/response');

const Zhang_UPLOAD_DIR = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(Zhang_UPLOAD_DIR)) fs.mkdirSync(Zhang_UPLOAD_DIR, { recursive: true });

const Zhang_LLM_KEY = process.env.LLM_API_KEY || process.env.SILICONFLOW_API_KEY;
const Zhang_LLM_MODEL = process.env.LLM_MODEL || process.env.SILICONFLOW_MODEL || 'deepseek-ai/DeepSeek-V4-Flash';
const Zhang_LLM_BASE = process.env.LLM_BASE_URL || 'https://api.siliconflow.cn';

async function Zhang_parseFile(filePath, ext) {
  ext = ext.toLowerCase();
  const data = fs.readFileSync(filePath);

  if (ext === '.txt' || ext === '.md' || ext === '.csv') {
    return data.toString('utf8');
  }

  if (ext === '.docx') {
    try {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer: data });
      return result.value;
    } catch (e) {
      throw new Error('docx 解析失败: ' + e.message);
    }
  }

  if (ext === '.pdf') {
    try {
      const pdfParse = require('pdf-parse');
      const result = await pdfParse(data);
      return result.text;
    } catch (e) {
      throw new Error('pdf 解析失败: ' + e.message);
    }
  }

  if (ext === '.pptx') {
    try {
      const JSZip = require('jszip');
      const zip = await JSZip.loadAsync(data);
      const slideFiles = Object.keys(zip.files)
        .filter(n => n.match(/^ppt\/slides\/slide\d+\.xml$/))
        .sort((a, b) => {
          const na = parseInt(a.match(/slide(\d+)/)[1], 10);
          const nb = parseInt(b.match(/slide(\d+)/)[1], 10);
          return na - nb;
        });
      let allText = '';
      for (const sf of slideFiles) {
        const xml = await zip.file(sf).async('string');
        const tMatches = xml.match(/<a:t>([^<]*)<\/a:t>/g) || [];
        const slideText = tMatches.map(m => m.replace(/<a:t>|<\/a:t>/g, '')).join(' ');
        allText += slideText.trim() + '\n\n';
      }
      const notesFiles = Object.keys(zip.files).filter(n => n.match(/^ppt\/notesSlides\/notesSlide\d+\.xml$/));
      for (const nf of notesFiles) {
        const xml = await zip.file(nf).async('string');
        const tMatches = xml.match(/<a:t>([^<]*)<\/a:t>/g) || [];
        if (tMatches.length) {
          const noteText = tMatches.map(m => m.replace(/<a:t>|<\/a:t>/g, '')).join(' ');
          allText += '[备注] ' + noteText.trim() + '\n';
        }
      }
      return allText.trim();
    } catch (e) {
      throw new Error('pptx 解析失败: ' + e.message);
    }
  }

  if (ext === '.doc') {
    try {
      const mammoth = require('mammoth');
      const result = await mammoth.extractRawText({ buffer: data });
      return result.value;
    } catch (e) {
      throw new Error('.doc 格式建议先另存为 .docx 再上传。解析失败: ' + e.message);
    }
  }

  throw new Error('不支持的文件类型: ' + ext);
}

function Zhang_chunkText(text, maxChars = 800, overlap = 120) {
  if (!text) return [];
  const cleaned = text.replace(/\r/g, '').replace(/\n{3,}/g, '\n\n').trim();
  const paragraphs = cleaned.split(/\n\n+/);
  const chunks = [];
  let cur = '';

  for (const p of paragraphs) {
    const trimmed = p.trim();
    if (!trimmed) continue;

    if (cur.length + trimmed.length + 2 > maxChars && cur.length > 0) {
      chunks.push(cur.trim());
      if (overlap > 0 && cur.length > overlap) {
        cur = cur.slice(-overlap) + '\n\n' + trimmed;
      } else {
        cur = trimmed;
      }
    } else {
      cur = cur ? cur + '\n\n' + trimmed : trimmed;
    }
  }
  if (cur.trim()) chunks.push(cur.trim());
  return chunks;
}

function Zhang_scoreChunk(query, chunkText) {
  const qWords = query.toLowerCase().split(/[\s，。！？、；：,.!?;:()（）【】\[\]"'"'"\-—_\/\\]+/).filter(w => w.length > 0);
  const tText = chunkText.toLowerCase();
  let score = 0;
  for (const w of qWords) {
    if (w.length < 2) continue;
    const regex = new RegExp(w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    const matches = tText.match(regex);
    if (matches) score += matches.length * Math.max(1, w.length);
  }
  if (qWords.some(w => tText.includes(w))) score += 2;
  return score;
}

async function Zhang_upload(req, res) {
  try {
    if (!req.file) return Zhang_err(res, '请选择文件', 400);

    const Zhang_file = req.file;
    const Zhang_ext = path.extname(Zhang_file.originalname).toLowerCase();
    const Zhang_allowed = ['.txt', '.md', '.docx', '.doc', '.pdf', '.pptx', '.csv'];
    if (!Zhang_allowed.includes(Zhang_ext)) {
      fs.unlinkSync(Zhang_file.path);
      return Zhang_err(res, '不支持的格式，允许：' + Zhang_allowed.join(' '), 400);
    }

    console.log('[Zhang KB] uploading:', Zhang_file.originalname, Zhang_file.size, Zhang_ext);

    const Zhang_text = await Zhang_parseFile(Zhang_file.path, Zhang_ext);
    console.log('[Zhang KB] parsed chars:', Zhang_text.length);

    const Zhang_chunks = Zhang_chunkText(Zhang_text, 800, 120);
    console.log('[Zhang KB] chunks:', Zhang_chunks.length);

    const Zhang_filename = Zhang_file.filename;
    const Zhang_originalName = Zhang_file.originalname;
    const [r] = await Zhang_pool.query(
      `INSERT INTO Zhang_kb_files (Zhang_filename, Zhang_original_name, Zhang_file_size, Zhang_file_type, Zhang_chunks_count)
       VALUES (?, ?, ?, ?, ?)`,
      [Zhang_filename, Zhang_originalName, Zhang_file.size, Zhang_ext, Zhang_chunks.length]
    );
    const Zhang_fileId = r.insertId;

    for (let i = 0; i < Zhang_chunks.length; i++) {
      await Zhang_pool.query(
        `INSERT INTO Zhang_kb_chunks (Zhang_file_id, Zhang_chunk_index, Zhang_chunk_text, Zhang_chunk_chars)
         VALUES (?, ?, ?, ?)`,
        [Zhang_fileId, i, Zhang_chunks[i], Zhang_chunks[i].length]
      );
    }

    fs.unlinkSync(Zhang_file.path);

    Zhang_ok(res, {
      Zhang_file_id: Zhang_fileId,
      Zhang_filename: Zhang_originalName,
      Zhang_chunks: Zhang_chunks.length,
      Zhang_chars: Zhang_text.length
    }, '文件上传解析成功');
  } catch (e) {
    console.error('[Zhang KB] upload error:', e);
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    Zhang_err(res, e.message || '上传失败', 500);
  }
}

async function Zhang_listFiles(req, res) {
  try {
    const [rows] = await Zhang_pool.query(
      'SELECT * FROM Zhang_kb_files ORDER BY id DESC'
    );
    Zhang_ok(res, rows);
  } catch (e) {
    Zhang_err(res, '查询失败: ' + e.message, 500);
  }
}

async function Zhang_deleteFile(req, res) {
  try {
    const Zhang_id = req.params.id;
    const [files] = await Zhang_pool.query('SELECT * FROM Zhang_kb_files WHERE id = ?', [Zhang_id]);
    if (!files.length) return Zhang_err(res, '文件不存在', 404);

    await Zhang_pool.query('DELETE FROM Zhang_kb_chunks WHERE Zhang_file_id = ?', [Zhang_id]);
    await Zhang_pool.query('DELETE FROM Zhang_kb_files WHERE id = ?', [Zhang_id]);
    Zhang_ok(res, null, '删除成功');
  } catch (e) {
    Zhang_err(res, '删除失败: ' + e.message, 500);
  }
}

async function Zhang_ask(req, res) {
  try {
    const Zhang_question = (req.body.Zhang_question || '').trim();
    if (!Zhang_question) return Zhang_err(res, '问题不能为空', 400);

    console.log('\n========== Zhang KB RAG ==========');
    console.log('[Zhang KB] question:', Zhang_question);

    const [allChunks] = await Zhang_pool.query(
      'SELECT c.id, c.Zhang_chunk_text, f.Zhang_original_name FROM Zhang_kb_chunks c JOIN Zhang_kb_files f ON c.Zhang_file_id = f.id'
    );

    if (!allChunks.length) {
      return Zhang_err(res, '知识库为空，请先上传文件', 400);
    }

    const scored = allChunks
      .map(c => ({ ...c, Zhang_score: Zhang_scoreChunk(Zhang_question, c.Zhang_chunk_text) }))
      .filter(c => c.Zhang_score > 0)
      .sort((a, b) => b.Zhang_score - a.Zhang_score)
      .slice(0, 5);

    if (!scored.length) {
      console.log('[Zhang KB] no relevant chunks found, fallback to top 5');
      const fallback = allChunks.slice(0, 5);
      scored.push(...fallback.map(c => ({ ...c, Zhang_score: 0, Zhang_fallback: true })));
    }

    const Zhang_context = scored.map((c, i) =>
      `[片段${i + 1}] 来源：${c.Zhang_original_name}\n${c.Zhang_chunk_text}`
    ).join('\n\n---\n\n');

    console.log('[Zhang KB] top chunks:', scored.map(s => `id=${s.id} score=${s.Zhang_score} source=${s.Zhang_original_name}`));
    console.log('[Zhang KB] context length:', Zhang_context.length, 'chars');
    console.log('----------------------------------');

    const Zhang_systemPrompt = `你是一个专业的知识库问答助手。请严格根据以下【知识库资料】回答用户的问题。
- 若资料中有相关信息，基于资料给出准确回答，并在回答中引用来源文件名。
- 若资料中没有相关信息，明确说"知识库中未找到相关内容"，然后可以用你自己的知识补充。
- 回答使用中文，结构清晰，适当使用 Markdown 格式。

【知识库资料】
${Zhang_context}`;

    const messages = [
      { role: 'system', content: Zhang_systemPrompt },
      { role: 'user', content: Zhang_question }
    ];

    console.log('[Zhang AI → SF] sending request...');
    console.log('[Zhang AI → SF] messages:', JSON.stringify(messages).slice(0, 500), '...');
    console.log('==================================');

    const reply = await Zhang_callSiliconFlow(messages);

    console.log('[Zhang AI ← SF] reply length:', reply.length);
    console.log('[Zhang AI ← SF] reply preview:', reply.slice(0, 200));
    console.log('==================================\n');

    Zhang_ok(res, {
      Zhang_reply: reply,
      Zhang_sources: scored.map(s => ({
        Zhang_file: s.Zhang_original_name,
        Zhang_score: s.Zhang_score,
        Zhang_preview: s.Zhang_chunk_text.slice(0, 120) + (s.Zhang_chunk_text.length > 120 ? '...' : '')
      })),
      Zhang_model: Zhang_LLM_MODEL
    });
  } catch (e) {
    console.error('[Zhang KB] ask error:', e);
    Zhang_err(res, '问答失败: ' + (e.message || String(e)), 500);
  }
}

function Zhang_callSiliconFlow(messages) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      model: Zhang_LLM_MODEL,
      messages: messages,
      temperature: 0.5,
      stream: false
    });

    const options = {
      hostname: 'api.siliconflow.cn',
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + Zhang_LLM_KEY,
        'Content-Length': Buffer.byteLength(body)
      },
      timeout: 60000
    };

    const req = https.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        console.log('[Zhang AI ← SF] raw status:', res.statusCode);
        console.log('[Zhang AI ← SF] raw body:', data.slice(0, 400));
        try {
          const parsed = JSON.parse(data);
          if (parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
            resolve(parsed.choices[0].message.content);
          } else {
            reject(new Error('unexpected SF response: ' + data.slice(0, 200)));
          }
        } catch (e) {
          reject(new Error('SF parse error: ' + e.message));
        }
      });
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('SiliconFlow timeout')); });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

module.exports = { Zhang_upload, Zhang_listFiles, Zhang_deleteFile, Zhang_ask };
