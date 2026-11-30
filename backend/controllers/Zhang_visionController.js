/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
const fs = require('fs');
const path = require('path');
const https = require('https');
const { Zhang_ok, Zhang_err } = require('../config/response');

const Zhang_UPLOAD_DIR = path.join(__dirname, '..', 'uploads', 'vision');
if (!fs.existsSync(Zhang_UPLOAD_DIR)) fs.mkdirSync(Zhang_UPLOAD_DIR, { recursive: true });

const Zhang_LLM_KEY = process.env.LLM_API_KEY || process.env.SILICONFLOW_API_KEY;
const Zhang_VISION_MODEL = process.env.LLM_VISION_MODEL || process.env.SILICONFLOW_VISION_MODEL || 'Qwen/Qwen3-VL-8B-Instruct';
const Zhang_LLM_BASE = process.env.LLM_BASE_URL || 'https://api.siliconflow.cn';

const Zhang_ALLOWED = {
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png',
  '.gif': 'image/gif', '.webp': 'image/webp', '.bmp': 'image/bmp'
};

function Zhang_toDataUrl(filePath, mime) {
  const data = fs.readFileSync(filePath);
  const base64 = data.toString('base64');
  return `data:${mime};base64,${base64}`;
}

function Zhang_callVision(messages) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({
      model: Zhang_VISION_MODEL,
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
        console.log('[Zhang Vision ← SF] raw status:', res.statusCode);
        console.log('[Zhang Vision ← SF] raw body:', data.slice(0, 500));
        try {
          const parsed = JSON.parse(data);
          if (parsed && parsed.choices && parsed.choices[0] && parsed.choices[0].message) {
            resolve({ status: res.statusCode, reply: parsed.choices[0].message.content });
          } else {
            resolve({ status: res.statusCode, reply: null, raw: data });
          }
        } catch (e) {
          resolve({ status: res.statusCode, reply: null, raw: data });
        }
      });
    });
    req.on('timeout', () => { req.destroy(); reject(new Error('SiliconFlow timeout')); });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function Zhang_analyze(req, res) {
  try {
    if (!req.file) return Zhang_err(res, '请上传图片', 400);
    const Zhang_file = req.file;
    const Zhang_ext = path.extname(Zhang_file.originalname).toLowerCase();
    const Zhang_mime = Zhang_ALLOWED[Zhang_ext];
    if (!Zhang_mime) {
      fs.unlinkSync(Zhang_file.path);
      return Zhang_err(res, '不支持的图片格式，允许：' + Object.keys(Zhang_ALLOWED).join(' '), 400);
    }
    if (Zhang_file.size > 10 * 1024 * 1024) {
      fs.unlinkSync(Zhang_file.path);
      return Zhang_err(res, '图片不能超过 10MB', 400);
    }

    const Zhang_prompt = (req.body.Zhang_prompt || '').trim() || '请详细描述这张图片的内容，包括主体、场景、颜色、文字等所有可见信息。';

    console.log('\n========== Zhang Vision ==========');
    console.log('[Zhang Vision] file:', Zhang_file.originalname, Zhang_file.size, Zhang_ext);
    console.log('[Zhang Vision] prompt:', Zhang_prompt);

    const Zhang_dataUrl = Zhang_toDataUrl(Zhang_file.path, Zhang_mime);
    console.log('[Zhang Vision] dataUrl length:', Zhang_dataUrl.length);

    const messages = [
      {
        role: 'user',
        content: [
          { type: 'text', text: Zhang_prompt },
          { type: 'image_url', image_url: { url: Zhang_dataUrl } }
        ]
      }
    ];

    console.log('[Zhang Vision → SF] model:', Zhang_VISION_MODEL);
    console.log('[Zhang Vision → SF] sending request...');

    const result = await Zhang_callVision(messages);

    fs.unlinkSync(Zhang_file.path);

    if (result.status >= 400 || !result.reply) {
      const errMsg = (result.raw && result.raw.error) ? JSON.stringify(result.raw.error) : '上游服务错误';
      console.error('[Zhang Vision] SF error:', result.status, errMsg);
      return Zhang_err(res, 'AI 服务错误: ' + errMsg.slice(0, 300), 502);
    }

    console.log('[Zhang Vision ← SF] reply length:', result.reply.length);
    console.log('[Zhang Vision ← SF] reply:', result.reply.slice(0, 300));
    console.log('==================================\n');

    Zhang_ok(res, {
      Zhang_reply: result.reply,
      Zhang_model: Zhang_VISION_MODEL,
      Zhang_file: Zhang_file.originalname,
      Zhang_size: Zhang_file.size
    });
  } catch (e) {
    console.error('[Zhang Vision] error:', e);
    if (req.file && fs.existsSync(req.file.path)) fs.unlinkSync(req.file.path);
    Zhang_err(res, '图像识别失败: ' + (e.message || String(e)), 500);
  }
}

module.exports = { Zhang_analyze };
