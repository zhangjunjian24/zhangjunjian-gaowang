# Zhang_interface.md — 后端接口文档

> 姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code
> 基础地址：`http://localhost:8331/api`  响应格式：`{ "code": 0, "msg": "...", "data": {...} }`

---

## 1. GET /api  — 后端运行状态 / 接口列表
- HTTP 方法：GET
- 请求参数：无
- 响应示例：
```json
{
  "code": 0,
  "msg": "后端接口运行中",
  "data": {
    "endpoints": [
      "POST /api/test-db",
      "GET  /api/ping",
      "GET  /api/news",
      "GET  /api/news/:id",
      "GET  /api/articles",
      "GET  /api/articles/:id"
    ]
  }
}
```
- 修改时间：2026-11-19

---

## 2. POST /api/test-db  — 动态测试 MySQL 连接
- HTTP 方法：POST
- Content-Type：application/json
- 请求参数（全部可选，缺省回退到 backend/.env）：
```json
{
  "host": "127.0.0.1",
  "user": "root",
  "password": "123456",
  "database": "Zhang_news_article"
}
```
- 成功响应：
```json
{
  "code": 0,
  "msg": "数据库连接成功",
  "data": { "version": "9.0.1", "now_time": "2026-11-19 12:34:56" }
}
```
- 失败响应：`{ "code": 500, "msg": "数据库连接失败：Access denied...", "data": null }`
- 修改时间：2026-11-19

---

## 3. GET /api/ping  — 连接池健康检查
- HTTP 方法：GET
- 请求参数：无（使用 backend/.env 中的凭据）
- 成功响应：
```json
{ "code": 0, "msg": "连接池正常", "data": { "pong": 1 } }
```
- 修改时间：2026-11-19

---

## 4. GET /api/news  — 科技新闻列表
- HTTP 方法：GET
- 请求参数：无
- 响应示例：
```json
{
  "code": 0,
  "msg": "新闻列表获取成功",
  "data": [
    {
      "id": 1,
      "Zhang_title": "国产大模型 ZhangGPT-5 发布 推理能力提升 300%",
      "Zhang_summary": "张钧健团队自研的 ZhangGPT-5 正式对外发布…",
      "Zhang_source": "ZhangTech 官方",
      "Zhang_published_at": "2026-11-18 09:30:00",
      "Zhang_created_at": "2026-11-19 10:00:00"
    }
  ]
}
```
- 修改时间：2026-11-19

---

## 5. GET /api/news/:id  — 单条新闻详情
- HTTP 方法：GET
- 路径参数：`id`（整数，主键）
- 成功响应（data 字段包含完整 content）：
```json
{
  "code": 0,
  "msg": "新闻详情获取成功",
  "data": { "id": 1, "Zhang_title": "...", "Zhang_content": "...", "...": "..." }
}
```
- 失败（不存在）：`{ "code": 404, "msg": "新闻不存在", "data": null }`
- 修改时间：2026-11-19

---

## 6. GET /api/articles  — 图文列表
- HTTP 方法：GET
- 请求参数：无
- 响应示例：
```json
{
  "code": 0,
  "msg": "图文列表获取成功",
  "data": [
    {
      "id": 1,
      "Zhang_title": "从零实现一个微型神经网络：手写反向传播",
      "Zhang_cover": "https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80",
      "Zhang_excerpt": "不依赖任何深度学习框架…",
      "Zhang_category": "AI 实战",
      "Zhang_author": "张钧健",
      "Zhang_published_at": "2026-11-18 10:00:00"
    }
  ]
}
```
- 修改时间：2026-11-19

---

## 7. GET /api/articles/:id  — 单条图文详情
- HTTP 方法：GET
- 路径参数：`id`（整数，主键）
- 成功响应（data 字段包含完整 content）：
```json
{ "code": 0, "msg": "图文详情获取成功", "data": { "...": "..." } }
```
- 失败（不存在）：`{ "code": 404, "msg": "图文不存在", "data": null }`
- 修改时间：2026-11-19
