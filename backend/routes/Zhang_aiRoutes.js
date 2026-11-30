/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
const express = require('express');
const Zhang_router = express.Router();
const { Zhang_chat } = require('../controllers/Zhang_aiController');

Zhang_router.post('/ai/chat', Zhang_chat);

module.exports = Zhang_router;
