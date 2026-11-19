/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const Zhang_pool = require('../config/db');
const { Zhang_ok, Zhang_err } = require('../config/response');

async function Zhang_listArticles(req, res) {
  try {
    const [rows] = await Zhang_pool.query(
      'SELECT id, Zhang_title, Zhang_cover, Zhang_excerpt, Zhang_category, Zhang_author, Zhang_published_at FROM Zhang_article ORDER BY Zhang_published_at DESC, id DESC'
    );
    Zhang_ok(res, rows, '图文列表获取成功');
  } catch (e) {
    Zhang_err(res, '查询失败：' + (e.message || String(e)), 500);
  }
}

async function Zhang_getArticle(req, res) {
  try {
    const id = req.params.id;
    const [rows] = await Zhang_pool.query(
      'SELECT * FROM Zhang_article WHERE id = ?',
      [id]
    );
    if (!rows.length) return Zhang_err(res, '图文不存在', 404);
    Zhang_ok(res, rows[0], '图文详情获取成功');
  } catch (e) {
    Zhang_err(res, '查询失败：' + (e.message || String(e)), 500);
  }
}

module.exports = { Zhang_listArticles, Zhang_getArticle };
