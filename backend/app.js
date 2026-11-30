/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const Zhang_app = express();
const Zhang_PORT = Number(process.env.PORT) || 8331;

Zhang_app.use(cors());
Zhang_app.use(express.json());
Zhang_app.use(express.urlencoded({ extended: true }));

Zhang_app.use(express.static(path.join(__dirname, '..', 'frontend')));

Zhang_app.use('/api', require('./routes/Zhang_dbTestRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_newsRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_articleRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_aiRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_convRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_kbRoutes'));
Zhang_app.use('/api', require('./routes/Zhang_visionRoutes'));

Zhang_app.get('/api', (req, res) => {
  res.json({
    code: 0,
    msg: '后端接口运行中',
    data: {
      endpoints: [
        'POST /api/test-db',
        'GET  /api/ping',
        'GET  /api/news',
        'GET  /api/news/:id',
        'GET  /api/articles',
        'GET  /api/articles/:id',
        'POST /api/ai/chat',
        'GET  /api/conversations',
        'POST /api/conversations',
        'PUT  /api/conversations/:id',
        'DELETE /api/conversations/:id',
        'GET  /api/conversations/:id/messages',
        'POST /api/kb/upload',
        'GET  /api/kb/files',
        'DELETE /api/kb/files/:id',
        'POST /api/kb/ask',
        'POST /api/vision/analyze'
      ]
    }
  });
});

Zhang_app.use((req, res) => {
  res.status(404).json({ code: 404, msg: '接口不存在: ' + req.originalUrl, data: null });
});

Zhang_app.use((err, req, res, next) => {
  console.error('[Zhang] server error:', err);
  res.status(500).json({ code: 500, msg: err.message || '服务器内部错误', data: null });
});

Zhang_app.listen(Zhang_PORT, () => {
  console.log(`[Zhang] 后端已启动: http://localhost:${Zhang_PORT}`);
});
