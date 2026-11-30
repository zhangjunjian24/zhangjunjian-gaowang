/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-25 | 大模型：Seed-Code */
const https = require('https');
const http = require('http');
const { URL } = require('url');
const { Zhang_ok, Zhang_err } = require('../config/response');
const Zhang_pool = require('../config/db');
const { Zhang_appendMessage } = require('./Zhang_convController');

const Zhang_LLM_KEY = process.env.LLM_API_KEY || process.env.SILICONFLOW_API_KEY;
const Zhang_LLM_BASE = process.env.LLM_BASE_URL || 'https://api.siliconflow.cn';
const Zhang_LLM_MODEL = process.env.LLM_MODEL || process.env.SILICONFLOW_MODEL || 'deepseek-ai/DeepSeek-V4-Flash';

function Zhang_callLLM(messages, modelOverride) {
  return new Promise((resolve, reject) => {
    const model = modelOverride || Zhang_LLM_MODEL;
    const body = JSON.stringify({
      model,
      messages,
      temperature: 0.7,
      stream: false
    });

    const parsed = new URL(Zhang_LLM_BASE + '/v1/chat/completions');
    const lib = parsed.protocol === 'https:' ? https : http;

    const options = {
      hostname: parsed.hostname,
      port: parsed.port || (parsed.protocol === 'https:' ? 443 : 80),
      path: parsed.pathname + (parsed.search || ''),
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${Zhang_LLM_KEY}`,
        'Content-Length': Buffer.byteLength(body)
      },
      timeout: 30000
    };

    console.log('\n========== Zhang AI Chat ==========');
    console.log('[Zhang AI → LLM] 完整请求体:');
    console.log(JSON.stringify({ model, messages }, null, 2));

    const req = lib.request(options, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        console.log('[Zhang AI ← LLM] status:', res.statusCode);
        try {
          const parsedBody = JSON.parse(data);
          console.log('[Zhang AI ← LLM] 完整响应体:');
          console.log(JSON.stringify(parsedBody, null, 2).slice(0, 2000));
          resolve({ status: res.statusCode, body: parsedBody });
        } catch (e) {
          resolve({ status: res.statusCode, body: { raw: data } });
        }
      });
    });

    req.on('timeout', () => { req.destroy(); reject(new Error('LLM request timeout (30s)')); });
    req.on('error', reject);
    req.write(body);
    req.end();
  });
}

async function Zhang_loadConvHistory(convId) {
  const [rows] = await Zhang_pool.query(
    `SELECT Zhang_role, Zhang_content FROM Zhang_messages
     WHERE Zhang_conversation_id = ? AND Zhang_role != 'system'
     ORDER BY id ASC LIMIT 40`,
    [convId]
  );
  return rows.map(r => ({ role: r.Zhang_role, content: r.Zhang_content }));
}

async function Zhang_chat(req, res) {
  let Zhang_convId = null;
  try {
    const Zhang_userMsg = (req.body.Zhang_message || '').trim();
    let Zhang_history = Array.isArray(req.body.Zhang_history) ? req.body.Zhang_history : [];
    Zhang_convId = req.body.Zhang_conv_id ? Number(req.body.Zhang_conv_id) : null;
    const Zhang_model = req.body.Zhang_model || null;

    if (!Zhang_userMsg) {
      return Zhang_err(res, '消息不能为空', 400);
    }
    if (!Zhang_LLM_KEY) {
      return Zhang_err(res, 'LLM_API_KEY 未配置', 500);
    }

    if (Zhang_convId) {
      Zhang_history = await Zhang_loadConvHistory(Zhang_convId);
    }

    const Zhang_messages = [
      { role: 'system', content: '你是一个专业、友善、简洁的中文助手，请用 Markdown 格式回复。回答要准确、有条理，适当使用列表、代码块等格式。' }
    ];
    for (const h of Zhang_history.slice(-20)) {
      if (h && h.role && h.content) {
        Zhang_messages.push({ role: h.role, content: String(h.content) });
      }
    }
    Zhang_messages.push({ role: 'user', content: Zhang_userMsg });

    const result = await Zhang_callLLM(Zhang_messages, Zhang_model);

    if (result.status >= 400) {
      console.error('[Zhang AI] LLM error:', result.status);
      return Zhang_err(
        res,
        (result.body && result.body.error && result.body.error.message) || `上游服务错误 ${result.status}`,
        502
      );
    }

    const reply = result.body && result.body.choices && result.body.choices[0] && result.body.choices[0].message
      ? result.body.choices[0].message.content
      : '(无内容)';

    if (Zhang_convId) {
      try {
        await Zhang_appendMessage(Zhang_convId, 'user', Zhang_userMsg);
        await Zhang_appendMessage(Zhang_convId, 'assistant', reply);
      } catch (dbErr) {
        console.warn('[Zhang AI] 保存消息到数据库失败:', dbErr.message);
      }
    }

    console.log('======================================\n');
    Zhang_ok(res, { Zhang_reply: reply, Zhang_model: Zhang_model || Zhang_LLM_MODEL, Zhang_conv_id: Zhang_convId });
  } catch (e) {
    console.error('[Zhang AI] chat error:', e);
    Zhang_err(res, 'AI 服务暂时不可用：' + (e.message || String(e)), 500);
  }
}

module.exports = { Zhang_chat };
