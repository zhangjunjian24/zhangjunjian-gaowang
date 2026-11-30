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

---

## �ӿڣ�/api/ai/chat
| �� | ֵ |
|----|----|
| HTTP ���� | POST |
| Content-Type | application/json |
| �޸�ʱ�� | 2026-11-23 13:47:17 |

**���������**
`json
{
  "Zhang_message": "��ã������һ�����Լ�",
  "Zhang_history": [
    { "role": "user",      "content": "��һ���û���Ϣ����ѡ��" },
    { "role": "assistant", "content": "��һ��AI�ظ�����ѡ��" }
  ]
}
`

**��Ӧ��ʽ���ɹ� code=0����**
`json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "Zhang_reply": "��ã����ǻ��� DeepSeek V4 Flash �� AI ���֡���",
    "Zhang_model": "deepseek-ai/DeepSeek-V4-Flash"
  }
}
`

**��Ӧ��ʽ��ʧ�ܣ���**
`json
{
  "code": 502,
  "msg": "���η������ 401",
  "data": null
}
`

**˵����**
- ��˴����� SiliconFlow https://api.siliconflow.cn/v1/chat/completions
- API Key �� Model ���� ackend/.env ��ȡ�����ڴ�����Ӳ����
- Zhang_history ��ౣ����� 20 ��������Զ��ضϣ�
- 30 �볬ʱ����ʱ���� 500

---

## �ӿڣ�POST /api/kb/upload
| �� | ֵ |
|----|----|
| HTTP ���� | POST |
| Content-Type | multipart/form-data |
| �޸�ʱ�� | 2026-11-23 14:08:25 |

**���������** �ֶ��� Zhang_file��֧�� .docx / .doc / .pdf / .pptx / .txt / .md / .csv����� 25MB��

**��Ӧ��ʽ���ɹ� code=0����**
`json
{
  "code": 0,
  "msg": "�ļ��ϴ������ɹ�",
  "data": {
    "Zhang_file_id": 1,
    "Zhang_filename": "test.pdf",
    "Zhang_chunks": 12,
    "Zhang_chars": 9856
  }
}
`

## �ӿڣ�GET /api/kb/files
�����������ϴ��ļ��б���

## �ӿڣ�DELETE /api/kb/files/:id
ɾ��ָ���ļ���������Ƭ�Ρ�

## �ӿڣ�POST /api/kb/ask
| �� | ֵ |
|----|----|
| HTTP ���� | POST |
| Content-Type | application/json |
| �޸�ʱ�� | 2026-11-23 14:08:25 |

**���������**
`json
{ "Zhang_question": "�������" }
`

**��Ӧ��ʽ���ɹ� code=0����**
`json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "Zhang_reply": "AI �ش�����...",
    "Zhang_sources": [
      { "Zhang_file": "֪ʶ�ļ�.pdf", "Zhang_score": 25, "Zhang_preview": "..." }
    ],
    "Zhang_model": "deepseek-ai/DeepSeek-V4-Flash"
  }
}
`

**˵����**
- RAG ���̣��ؼ��ʴ�ּ��� top5 chunks �� ƴ�� system prompt �� ���� SiliconFlow
- ��˿���̨���ӡ���͸� AI ���������ݺͷ�������

---

## �ӿڣ�POST /api/vision/analyze
| �� | ֵ |
|----|----|
| HTTP ���� | POST |
| Content-Type | multipart/form-data |
| �޸�ʱ�� | 2026-11-23 14:23:09 |
| AI ģ�� | Qwen/Qwen3-VL-8B-Instruct��SiliconFlow�� |

**���������**
- Zhang_image�������ͼƬ�ļ���֧�� .jpg/.jpeg/.png/.gif/.webp/.bmp����� 10MB
- Zhang_prompt����ѡ�����Զ���ʶ��ָ�Ĭ��"����ϸ��������ͼƬ������..."

**��Ӧ��ʽ���ɹ� code=0����**
`json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "Zhang_reply": "Qwen3-VL-8B-Instruct ��ʶ������...",
    "Zhang_model": "Qwen/Qwen3-VL-8B-Instruct",
    "Zhang_file": "photo.jpg",
    "Zhang_size": 1234567
  }
}
`

**ʵ��˵����**
- ��˽�ͼƬתΪ base64 data URL��ͨ�� SiliconFlow /v1/chat/completions �Զ�ģ̬ messages ��ʽ����
- messages ��ʽ��content ���麬 {type:"text"} �� {type:"image_url"} ����
- ��˿���̨��ӡ����/���� AI ����������

---

## 接口：GET /api/conversations  — 会话列表
| 项 | 值 |
|----|----|
| HTTP 方法 | GET |
| 修改时间 | 2026-11-25 10:30:00 |

**请求参数**：无

**响应格式（成功 code=0）**：
`json
{
  "code": 0,
  "msg": "ok",
  "data": [
    { "id": 1, "Zhang_title": "项目技术栈咨询", "Zhang_model": "deepseek-ai/DeepSeek-V4-Flash", "Zhang_created_at": "2026-11-25 10:20:17", "Zhang_updated_at": "2026-11-25 10:20:17" }
  ]
}
`

---

## 接口：POST /api/conversations  — 创建会话
| 项 | 值 |
|----|----|
| HTTP 方法 | POST |
| Content-Type | application/json |
| 修改时间 | 2026-11-25 10:30:00 |

**请求参数**：
`json
{ "Zhang_title": "新对话", "Zhang_model": "deepseek-ai/DeepSeek-V4-Flash" }
`

**响应格式（成功 code=0）**：返回完整新建的会话对象（含 id 和时间戳）。

---

## 接口：PUT /api/conversations/:id  — 重命名会话
| 项 | 值 |
|----|----|
| HTTP 方法 | PUT |
| Content-Type | application/json |
| 修改时间 | 2026-11-25 10:30:00 |

**请求参数**：
`json
{ "Zhang_title": "新的标题" }
`

**失败（不存在）**：{ "code": 404, "msg": "会话不存在", "data": null }

---

## 接口：DELETE /api/conversations/:id  — 删除会话（级联删除消息）
| 项 | 值 |
|----|----|
| HTTP 方法 | DELETE |
| 修改时间 | 2026-11-25 10:30:00 |

**路径参数**：id（整数，主键）
**响应（成功 code=0）**：{ "code": 0, "msg": "ok", "data": { "id": 5 } }

---

## 接口：GET /api/conversations/:id/messages  — 获取会话消息历史
| 项 | 值 |
|----|----|
| HTTP 方法 | GET |
| 修改时间 | 2026-11-25 10:30:00 |

**路径参数**：id（整数，会话主键）

**响应格式（成功 code=0）**：
`json
{
  "code": 0,
  "msg": "ok",
  "data": {
    "conversation": { "id": 1, "Zhang_title": "...", "Zhang_model": "...", "Zhang_created_at": "...", "Zhang_updated_at": "..." },
    "messages": [
      { "id": 1, "Zhang_role": "system", "Zhang_content": "...", "Zhang_created_at": "..." },
      { "id": 2, "Zhang_role": "user", "Zhang_content": "...", "Zhang_created_at": "..." },
      { "id": 3, "Zhang_role": "assistant", "Zhang_content": "...", "Zhang_created_at": "..." }
    ]
  }
}
`

---

## 接口：POST /api/ai/chat（更新） — AI 对话支持会话持久化
| 项 | 值 |
|----|----|
| HTTP 方法 | POST |
| Content-Type | application/json |
| 修改时间 | 2026-11-25 10:30:00 |

**请求参数**：
`json
{
  "Zhang_message": "你好",
  "Zhang_conv_id": 9,
  "Zhang_model": "deepseek-ai/DeepSeek-V4-Flash"
}
`

**说明**：
- 新增 Zhang_conv_id：若传入有效会话 ID，后端自动从数据库加载该会话历史消息，并把本轮 user/assistant 消息写入数据库（Zhang_messages 表）。
- 控制台打印完整发送给 LLM 的请求体（model + messages）和完整接收的响应体（choices + usage）。
- 统一读取规范环境变量 LLM_API_KEY / LLM_BASE_URL / LLM_MODEL，兼容旧变量。
