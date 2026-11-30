/* 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-23 | 大模型：Seed-Code */
const express = require('express');
const multer = require('multer');
const path = require('path');
const Zhang_router = express.Router();
const { Zhang_analyze } = require('../controllers/Zhang_visionController');

function Zhang_fixName(name) {
  try {
    const b = Buffer.from(name, 'latin1');
    const fixed = b.toString('utf8');
    if (fixed && !fixed.includes('\uFFFD') && fixed.length < name.length * 1.5) return fixed;
  } catch (e) {}
  return name;
}

const Zhang_storage = multer.diskStorage({
  destination: path.join(__dirname, '..', 'uploads', 'vision'),
  filename: (req, file, cb) => {
    file.originalname = Zhang_fixName(file.originalname);
    const Zhang_ts = Date.now();
    const Zhang_safeName = file.originalname.replace(/[^a-zA-Z0-9_\u4e00-\u9fa5.-]/g, '_');
    cb(null, `${Zhang_ts}_${Zhang_safeName}`);
  }
});
const Zhang_uploader = multer({
  storage: Zhang_storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => { cb(null, true); }
});

Zhang_router.post('/vision/analyze', Zhang_uploader.single('Zhang_image'), Zhang_analyze);

module.exports = Zhang_router;
