/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-25 | 大模型：Seed-Code */
const express = require('express');
const Zhang_router = express.Router();
const {
  Zhang_listConversations,
  Zhang_createConversation,
  Zhang_renameConversation,
  Zhang_deleteConversation,
  Zhang_getMessages
} = require('../controllers/Zhang_convController');

Zhang_router.get('/conversations', Zhang_listConversations);
Zhang_router.post('/conversations', Zhang_createConversation);
Zhang_router.put('/conversations/:id', Zhang_renameConversation);
Zhang_router.delete('/conversations/:id', Zhang_deleteConversation);
Zhang_router.get('/conversations/:id/messages', Zhang_getMessages);

module.exports = Zhang_router;
