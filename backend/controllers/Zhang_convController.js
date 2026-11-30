/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-25 | 大模型：Seed-Code */
const Zhang_pool = require('../config/db');
const { Zhang_ok, Zhang_err } = require('../config/response');

async function Zhang_listConversations(req, res) {
  try {
    const [rows] = await Zhang_pool.query(
      `SELECT id, Zhang_title, Zhang_model, Zhang_created_at, Zhang_updated_at
       FROM Zhang_conversations
       ORDER BY Zhang_updated_at DESC, id DESC`
    );
    Zhang_ok(res, rows);
  } catch (e) {
    console.error('[Zhang Conv] list error:', e);
    Zhang_err(res, '查询会话失败：' + e.message, 500);
  }
}

async function Zhang_createConversation(req, res) {
  try {
    const Zhang_title = (req.body && req.body.Zhang_title) || '新对话';
    const Zhang_model = (req.body && req.body.Zhang_model)
      || process.env.LLM_MODEL
      || process.env.ZHANG_MODEL
      || 'deepseek-ai/DeepSeek-V4-Flash';

    const [result] = await Zhang_pool.query(
      `INSERT INTO Zhang_conversations (Zhang_title, Zhang_model) VALUES (?, ?)`,
      [Zhang_title, Zhang_model]
    );

    const [[newRow]] = await Zhang_pool.query(
      `SELECT * FROM Zhang_conversations WHERE id = ?`,
      [result.insertId]
    );

    console.log('[Zhang Conv] created id=' + result.insertId + ' title=' + Zhang_title);
    Zhang_ok(res, newRow);
  } catch (e) {
    console.error('[Zhang Conv] create error:', e);
    Zhang_err(res, '创建会话失败：' + e.message, 500);
  }
}

async function Zhang_renameConversation(req, res) {
  try {
    const id = Number(req.params.id);
    const Zhang_title = (req.body && req.body.Zhang_title) || '';
    if (!Zhang_title) return Zhang_err(res, '标题不能为空', 400);

    const [result] = await Zhang_pool.query(
      `UPDATE Zhang_conversations SET Zhang_title = ? WHERE id = ?`,
      [Zhang_title, id]
    );

    if (result.affectedRows === 0) return Zhang_err(res, '会话不存在', 404);
    Zhang_ok(res, { id, Zhang_title });
  } catch (e) {
    console.error('[Zhang Conv] rename error:', e);
    Zhang_err(res, '重命名会话失败：' + e.message, 500);
  }
}

async function Zhang_deleteConversation(req, res) {
  try {
    const id = Number(req.params.id);

    const [result] = await Zhang_pool.query(
      `DELETE FROM Zhang_conversations WHERE id = ?`,
      [id]
    );

    if (result.affectedRows === 0) return Zhang_err(res, '会话不存在', 404);
    console.log('[Zhang Conv] deleted id=' + id);
    Zhang_ok(res, { id });
  } catch (e) {
    console.error('[Zhang Conv] delete error:', e);
    Zhang_err(res, '删除会话失败：' + e.message, 500);
  }
}

async function Zhang_getMessages(req, res) {
  try {
    const id = Number(req.params.id);

    const [[conv]] = await Zhang_pool.query(
      `SELECT * FROM Zhang_conversations WHERE id = ?`, [id]
    );
    if (!conv) return Zhang_err(res, '会话不存在', 404);

    const [messages] = await Zhang_pool.query(
      `SELECT id, Zhang_role, Zhang_content, Zhang_created_at
       FROM Zhang_messages
       WHERE Zhang_conversation_id = ?
       ORDER BY id ASC`,
      [id]
    );

    Zhang_ok(res, { conversation: conv, messages });
  } catch (e) {
    console.error('[Zhang Conv] getMessages error:', e);
    Zhang_err(res, '获取消息失败：' + e.message, 500);
  }
}

async function Zhang_appendMessage(convId, role, content) {
  await Zhang_pool.query(
    `INSERT INTO Zhang_messages (Zhang_conversation_id, Zhang_role, Zhang_content) VALUES (?, ?, ?)`,
    [convId, role, content]
  );
  await Zhang_pool.query(
    `UPDATE Zhang_conversations SET Zhang_updated_at = NOW() WHERE id = ?`,
    [convId]
  );
}

module.exports = {
  Zhang_listConversations,
  Zhang_createConversation,
  Zhang_renameConversation,
  Zhang_deleteConversation,
  Zhang_getMessages,
  Zhang_appendMessage
};
