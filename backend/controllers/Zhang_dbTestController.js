/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const Zhang_pool = require('../config/db');
const { Zhang_ok, Zhang_err } = require('../config/response');

async function Zhang_testDb(req, res) {
  const { user, password, host, database } = req.body || {};
  try {
    const mysql = require('mysql2/promise');
    const Zhang_conn = await mysql.createConnection({
      host: host || process.env.DB_HOST || '127.0.0.1',
      user: user || process.env.DB_USER || 'root',
      password: password ?? process.env.DB_PASSWORD ?? '',
      database: database || undefined,
      port: Number(process.env.DB_PORT) || 3306
    });
    const [rows] = await Zhang_conn.query('SELECT VERSION() AS version, NOW() AS now_time');
    await Zhang_conn.end();
    Zhang_ok(res, rows[0], '数据库连接成功');
  } catch (e) {
    Zhang_err(res, '数据库连接失败：' + (e && e.message ? e.message : String(e)), 500);
  }
}

async function Zhang_ping(req, res) {
  try {
    const [rows] = await Zhang_pool.query('SELECT 1 AS pong');
    Zhang_ok(res, rows[0], '连接池正常');
  } catch (e) {
    Zhang_err(res, '连接池异常：' + (e.message || String(e)), 500);
  }
}

module.exports = { Zhang_testDb, Zhang_ping };
