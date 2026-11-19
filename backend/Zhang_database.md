-- ===================================================================
--  Zhang_database.md  数据库重建脚本
--  姓名：张钧健 | 学号：24001010331 | 时间：2026-11-19 | 大模型：Seed-Code
--  使用方式：mysql -u root -proot < Zhang_database.sql
--  或直接在 MySQL Workbench / 命令行粘贴执行
-- ===================================================================

DROP DATABASE IF EXISTS Zhang_news_article;
CREATE DATABASE Zhang_news_article
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;
USE Zhang_news_article;

-- ---------- Zhang_news 科技新闻表 ----------
CREATE TABLE Zhang_news (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  Zhang_title VARCHAR(200) NOT NULL COMMENT '新闻标题',
  Zhang_summary VARCHAR(500) NOT NULL COMMENT '新闻摘要',
  Zhang_content TEXT COMMENT '正文内容',
  Zhang_source VARCHAR(100) DEFAULT NULL COMMENT '来源',
  Zhang_published_at DATETIME NOT NULL COMMENT '发布时间',
  Zhang_created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP COMMENT '入库时间',
  PRIMARY KEY (id),
  KEY idx_published_at (Zhang_published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='科技新闻表';

INSERT INTO Zhang_news
  (Zhang_title, Zhang_summary, Zhang_content, Zhang_source, Zhang_published_at)
VALUES
  ('国产大模型 ZhangGPT-5 发布 推理能力提升 300%',
   '张钧健团队自研的 ZhangGPT-5 正式对外发布，在多项中文基准测试中刷新纪录，推理速度更快、成本更低。',
   'ZhangGPT-5 采用了稀疏专家架构，总参数规模达 560B，激活参数仅 68B。经评测，在 C-Eval、CMMLU、HumanEval 等榜单上综合领先上一代 300%。',
   'ZhangTech 官方', '2026-11-18 09:30:00'),

  ('量子计算机 Zhang-Q2 实现百万量子比特稳定运行',
   '中国科学院与 ZhangLab 合作研发的 Zhang-Q2 量子计算机首次实现超过 1,000,000 量子比特的稳定运行。',
   '该系统基于自研的超导量子比特工艺，在 10mK 极低温环境下保持相干时间超过 300 微秒，为密码分析、药物分子模拟开辟新可能。',
   '科技日报', '2026-11-17 14:12:00'),

  ('ZhangOS 3.0 正式版发布 开源桌面操作系统',
   '国产开源桌面操作系统 ZhangOS 3.0 正式版发布，带来全新的 Zhang-Flutter 桌面环境和自研包管理器。',
   'ZhangOS 3.0 基于 Linux 内核 6.12 LTS，默认集成 AI 助手 ZhangCopilot，支持 x86_64、ARM64、LoongArch 等多种架构。',
   '开源中国', '2026-11-16 20:05:00'),

  ('AI 制药突破：ZhangDrug 平台找到新型抗癌候选药物',
   'ZhangDrug AI 药物研发平台凭借 AlphaFold 级别的蛋白质结构预测能力，成功筛选出针对 KRAS 突变的新型小分子抑制剂。',
   '该候选药物已通过体外细胞实验，IC50 达到纳摩尔级别，预计 2027 年进入 I 期临床试验。',
   'Nature 子刊', '2026-11-15 10:00:00'),

  ('全球首个 Zhang-eVTOL 载人飞行完成 续航 200 公里',
   '由 ZhangAero 研发的纯电动垂直起降飞行器 Zhang-eVTOL 在广州完成首次载人飞行，续航里程突破 200 公里。',
   'Zhang-eVTOL 采用 12 旋翼分布式电推进系统，最大起飞重量 680kg，最高时速 320km/h，预计 2028 年投入城市空中交通运营。',
   '新华网', '2026-11-14 16:45:00'),

  ('张钧健教授团队提出 ZhangNet 神经网络新范式',
   '清华大学计算机系张钧健团队在 NeurIPS 2026 上提出 ZhangNet，一种兼具稀疏性和动态性的新型神经网络结构。',
   'ZhangNet 在保持同等精度下将训练显存降低 75%，训练速度提升 2.3 倍，已被多家头部云厂商采用。',
   'NeurIPS 2026', '2026-11-13 21:18:00'),

  ('6G 试验网 Zhang-6G 在深圳开通 峰值速率 1Tbps',
   '我国首张 6G 试验网 Zhang-6G 在深圳南山区正式开通，使用太赫兹频段实现峰值速率 1Tbps。',
   '该网络由中兴通讯、华为、ZhangCom 联合建设，空口时延低于 0.1ms，将为全息通信、数字孪生提供关键支撑。',
   'C114 通信网', '2026-11-12 11:20:00'),

  ('可控核聚变 Zhang-Fusion 反应堆持续运行突破 1000 秒',
   '中核集团与 ZhangEnergy 联合研制的 Zhang-Fusion 托卡马克装置，等离子体持续运行时间突破 1000 秒。',
   '这一里程碑标志着我国在可控核聚变领域迈出关键一步，距离商业化并网发电目标预计还有 5 到 8 年。',
   '央视新闻', '2026-11-11 08:30:00'),

  ('区块链 ZhangChain 3.0 上线 日交易处理量达 100 万笔',
   '国产联盟链 ZhangChain 3.0 正式上线，采用分层分片架构，日交易处理能力提升至 100 万笔以上。',
   'ZhangChain 已在供应链金融、数字版权、政务可信存证等 20+ 行业落地，节点数超过 3000 个。',
   '巴比特资讯', '2026-11-10 15:00:00');

-- ---------- Zhang_article 图文列表表 ----------
CREATE TABLE Zhang_article (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT COMMENT '主键',
  Zhang_title VARCHAR(200) NOT NULL COMMENT '图文标题',
  Zhang_cover VARCHAR(500) DEFAULT NULL COMMENT '封面图片 URL',
  Zhang_excerpt VARCHAR(500) DEFAULT NULL COMMENT '摘要',
  Zhang_content TEXT COMMENT '正文 HTML 或 Markdown',
  Zhang_category VARCHAR(50) DEFAULT '科技' COMMENT '分类',
  Zhang_author VARCHAR(50) DEFAULT '张钧健' COMMENT '作者',
  Zhang_published_at DATETIME NOT NULL COMMENT '发布时间',
  PRIMARY KEY (id),
  KEY idx_category (Zhang_category),
  KEY idx_published_at (Zhang_published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COMMENT='图文列表表';

INSERT INTO Zhang_article
  (Zhang_title, Zhang_cover, Zhang_excerpt, Zhang_content, Zhang_category, Zhang_author, Zhang_published_at)
VALUES
  ('从零实现一个微型神经网络：手写反向传播',
   'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=800&q=80',
   '不依赖任何深度学习框架，只使用 NumPy，带你一步步手写一个两层全连接网络，理解反向传播的每一个细节。',
   '# 手写神经网络\n\n本文使用纯 numpy 实现一个两层神经网络，并在 MNIST 上达到 97% 准确率。',
   'AI 实战', '张钧健', '2026-11-18 10:00:00'),

  ('一张图看懂 HTTP/3 的 QUIC 协议',
   'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80',
   'HTTP/3 为什么更快？QUIC 协议解决了哪些 HTTP/2 的痛点？本文用图解方式带你彻底搞懂。',
   '# QUIC 协议解析\n\nQUIC 基于 UDP，将传输层握手从 TCP+TLS 的 2-RTT 压缩到 1-RTT。',
   '网络协议', '张钧健', '2026-11-17 18:30:00'),

  ('TypeScript 5.7 类型体操实战：实现一个类型安全的 EventBus',
   'https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800&q=80',
   '利用 TypeScript 的条件类型、映射类型和模板字面量类型，实现一个事件名与回调参数强绑定的 EventBus。',
   '# EventBus\n\n本文用到了 keyof、infer、as const 等高级特性。',
   '前端工程', '张钧健', '2026-11-16 14:00:00'),

  ('Rust 异步运行时 Tokio 源码精读（一）Reactor 模型',
   'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800&q=80',
   'Tokio 是 Rust 生态最流行的异步运行时，本文从 Reactor 模型出发，解析其事件驱动核心实现。',
   '# Tokio Reactor\n\n核心组件：driver、registry、task scheduler。',
   '后端架构', '张钧健', '2026-11-15 09:20:00'),

  ('低代码 ZhangLowCode 平台技术选型与实现思路',
   'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?w=800&q=80',
   '自研低代码平台的技术栈：设计器引擎、Schema 驱动渲染、DSL 解析器、代码生成器，一文全讲透。',
   '# 低代码架构\n\n设计器基于 Vue3 + Pinia，运行时渲染器基于 React。',
   '全栈实战', '张钧健', '2026-11-14 16:00:00'),

  ('Prompt Engineering 高阶技巧：从 Zero-Shot 到 Zhang-COT',
   'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80',
   '思维链（Chain-of-Thought）如何写才有效？本文提出 Zhang-COT 模板，在 8 个推理任务上平均提升 22%。',
   '# Zhang-COT\n\n核心公式：角色 + 任务 + 步骤分解 + 格式约束。',
   'AI 应用', '张钧健', '2026-11-13 11:45:00'),

  ('Docker 镜像瘦身从 1.2GB 到 42MB 的完整实战',
   'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=800&q=80',
   '多阶段构建、distroless、静态编译、.dockerignore……一张清单帮你把镜像体积压到极致。',
   '# 镜像瘦身\n\n关键：多阶段构建 + Alpine 基础镜像 + 剥离调试符号。',
   'DevOps', '张钧健', '2026-11-12 20:00:00'),

  ('图解 SSL/TLS 握手全过程：Client Hello 到 Finished',
   'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&q=80',
   '本文逐帧拆解 TLS 1.3 握手的 1-RTT 过程，附 Wireshark 抓包截图和字段说明。',
   '# TLS 1.3\n\n相比 TLS 1.2 减少 1 个 RTT，握手消息从 6 个减到 3 个。',
   '网络安全', '张钧健', '2026-11-11 13:10:00'),

  ('MySQL 索引失效的 12 种常见场景（含 Zhang-Branch 验证脚本）',
   'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=800&q=80',
   '函数操作、隐式类型转换、OR、LIKE 前缀模糊、联合索引最左前缀……每种场景都附可复现 SQL。',
   '# 索引失效\n\n记得开启 EXPLAIN ANALYZE 来验证！',
   '数据库', '张钧健', '2026-11-10 08:45:00'),

  ('用 Canvas 实现一个可交互的粒子动画背景',
   'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80',
   '纯原生 JS + Canvas，无任何第三方库，带你实现一个鼠标可交互的星空粒子动画背景。',
   '# Canvas 粒子\n\n核心：requestAnimationFrame + 向量运算 + 鼠标斥力。',
   '前端动效', '张钧健', '2026-11-09 22:30:00');
