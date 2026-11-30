/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
require('dotenv').config();
const Zhang_pool = require('./config/db');

(async () => {
  try {
    console.log('[Zhang KB] creating tables...');
    await Zhang_pool.query(`
      CREATE TABLE IF NOT EXISTS Zhang_kb_files (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Zhang_filename VARCHAR(255) NOT NULL,
        Zhang_original_name VARCHAR(255),
        Zhang_file_size BIGINT DEFAULT 0,
        Zhang_file_type VARCHAR(50),
        Zhang_chunks_count INT DEFAULT 0,
        Zhang_status VARCHAR(20) DEFAULT 'done',
        Zhang_created_at DATETIME DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    await Zhang_pool.query(`
      CREATE TABLE IF NOT EXISTS Zhang_kb_chunks (
        id INT AUTO_INCREMENT PRIMARY KEY,
        Zhang_file_id INT NOT NULL,
        Zhang_chunk_index INT NOT NULL,
        Zhang_chunk_text TEXT NOT NULL,
        Zhang_chunk_chars INT DEFAULT 0,
        Zhang_created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
        INDEX idx_file_id (Zhang_file_id)
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);
    console.log('[Zhang KB] tables created OK');

    const [files] = await Zhang_pool.query('SELECT COUNT(*) AS c FROM Zhang_kb_files');
    const [chunks] = await Zhang_pool.query('SELECT COUNT(*) AS c FROM Zhang_kb_chunks');
    console.log('[Zhang KB] files:', files[0].c, 'chunks:', chunks[0].c);
    process.exit(0);
  } catch (e) {
    console.error('[Zhang KB] ERR:', e.message);
    process.exit(1);
  }
})();
