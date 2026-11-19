/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const express = require('express');
const Zhang_router = express.Router();
const Zhang_dbTestCtrl = require('../controllers/Zhang_dbTestController');

Zhang_router.post('/test-db', Zhang_dbTestCtrl.Zhang_testDb);
Zhang_router.get('/ping', Zhang_dbTestCtrl.Zhang_ping);

module.exports = Zhang_router;
