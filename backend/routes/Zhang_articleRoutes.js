/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code */
const express = require('express');
const Zhang_router = express.Router();
const Zhang_ctrl = require('../controllers/Zhang_articleController');

Zhang_router.get('/articles', Zhang_ctrl.Zhang_listArticles);
Zhang_router.get('/articles/:id', Zhang_ctrl.Zhang_getArticle);

module.exports = Zhang_router;
