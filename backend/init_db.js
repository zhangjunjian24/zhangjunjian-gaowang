/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const fs = require('fs');
const path = require('path');
require('dotenv').config();
const mysql = require('mysql2/promise');

async function Zhang_execSql() {
  const Zhang_md = fs.readFileSync(path.join(__dirname, 'Zhang_database.md'), 'utf8');
  const Zhang_lines = Zhang_md.split(/\r?\n/);
  const Zhang_stmts = [];
  let Zhang_buf = '';
  for (const line of Zhang_lines) {
    const Zhang_trim = line.trim();
    if (!Zhang_trim || Zhang_trim.startsWith('--')) continue;
    Zhang_buf += line + '\n';
    if (Zhang_buf.trim().endsWith(';')) {
      Zhang_stmts.push(Zhang_buf.trim());
      Zhang_buf = '';
    }
  }
  if (Zhang_buf.trim()) Zhang_stmts.push(Zhang_buf.trim());

  console.log(`[Zhang] 解析到 ${Zhang_stmts.length} 条 SQL 语句`);

  const Zhang_conn = await mysql.createConnection({
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || '',
    port: Number(process.env.DB_PORT) || 3306,
    multipleStatements: true
  });

  try {
    for (const stmt of Zhang_stmts) {
      const Zhang_firstLine = stmt.split('\n')[0].slice(0, 60);
      process.stdout.write(`  > ${Zhang_firstLine} ... `);
      await Zhang_conn.query(stmt);
      console.log('OK');
    }
    console.log('[Zhang] 数据库初始化完成 ✓');

    const [rows] = await Zhang_conn.query(
      `SELECT 'Zhang_news' AS t, COUNT(*) AS c FROM Zhang_news
       UNION ALL
       SELECT 'Zhang_article', COUNT(*) FROM Zhang_article`
    );
    console.table(rows);
  } finally {
    await Zhang_conn.end();
  }
}

Zhang_execSql().catch(e => {
  console.error('[Zhang] 初始化失败:', e.message);
  process.exit(1);
});
