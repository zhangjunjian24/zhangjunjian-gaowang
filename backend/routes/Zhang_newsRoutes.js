/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const express = require('express');
const Zhang_router = express.Router();
const Zhang_ctrl = require('../controllers/Zhang_newsController');

Zhang_router.get('/news', Zhang_ctrl.Zhang_listNews);
Zhang_router.get('/news/:id', Zhang_ctrl.Zhang_getNews);

module.exports = Zhang_router;
