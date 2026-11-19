---
name: "github-push"
description: "Commits and pushes the current project to a GitHub remote via SSH. Invoke when user asks to push, deploy, or submit code to GitHub repositories."
---

# GitHub Push Skill

一键把当前项目提交并推送到 GitHub 远程仓库，使用 ed25519 SSH 密钥。

## 工作流

### 1. 前置检查
```powershell
git rev-parse --is-inside-work-tree
git status --porcelain
git branch --show-current
git remote -v
```

### 2. 确认 SSH 密钥与配置
- 检查 `~/.ssh/config` 是否有 GitHub 条目，指向 `~/.ssh/id_ed25519_zhangjunjian`
- 若没有，追加：
```
Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/id_ed25519_zhangjunjian
  IdentitiesOnly yes
```
- 测试 SSH 握手：`ssh -T git@github.com`（会打印 Hi 用户名 或 "Permission denied (publickey)"）

### 3. 设置/切换 remote
- 用户提供 HTTPS 地址时（如 `https://github.com/OWNER/REPO.git`），**自动转换为 SSH 形式**：`git@github.com:OWNER/REPO.git`
- 如果已有 origin：`git remote set-url origin <ssh-url>`
- 否则：`git remote add origin <ssh-url>`

### 4. 提交本地变更
```powershell
git add -A
git commit -m "feat: auto commit before push"   # 如有变更才 commit
```

### 5. 推送
```powershell
# 首次推送（设置 upstream）
git push -u origin master    # 或 main，以当前分支为准
# 后续推送
git push
```

### 6. 验证
```powershell
git ls-remote origin
```

## 错误处理

| 现象 | 处理 |
|------|------|
| `Permission denied (publickey)` | SSH config 未生效，检查 `~/.ssh/config` 路径 / 密钥是否被 GitHub 信任 |
| `fatal: remote origin already exists` | `git remote set-url origin <url>` 替换 |
| `fatal: The current branch ... has no upstream branch` | `git push -u origin <branch>` |
| `src refspec master does not match any` | 可能默认分支名是 main，先 `git branch` 看一下 |
| 403 Repository not found | 仓库地址错 / 无权限，让用户确认仓库已在 GitHub 创建 |

## 固定仓库默认值（本项目）

| 项 | 值 |
|----|----|
| SSH 私钥 | `~/.ssh/id_ed25519_zhangjunjian` |
| 公钥注释 | `zhangjunjian24@dnui.edu.cn` |
| 目标仓库 | `git@github.com:zhangjunjian24/zhangjunjian-gaowang.git` |
