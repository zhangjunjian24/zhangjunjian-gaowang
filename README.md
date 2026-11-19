# 知乎制作和模仿

- **姓名**：张钧健
- **学号**：24001010331
- **项目名称**：知乎制作和模仿
- **项目类别**：模仿
- **后端**：Node.js + Express，端口 8331，所有接口 `/api/` 前缀
- **前端**：原生 HTML/CSS/JavaScript，无第三方框架
- **数据库**：MySQL 9.0

## 启动方式

```bat
backend_start.bat
```

启动后访问：http://localhost:8331/

## 目录结构

```
.
├── frontend/          前端静态资源（由 Express 托管）
│   ├── css/
│   ├── js/
│   ├── fonts/
│   ├── images/
│   ├── index.html         首页 + 导航
│   ├── database.html      数据库连接测试
│   ├── news.html          科技新闻列表
│   └── articles.html      图文列表
├── backend/              Node.js + Express
│   ├── app.js
│   ├── .env
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── Zhang_interface.md
│   └── Zhang_database.md
├── AGENTS.md              开发规则
├── Zhang_prompt.md        指令记录
└── backend_start.bat      一键启动
```
