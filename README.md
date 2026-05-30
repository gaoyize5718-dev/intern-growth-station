# 实习能量站 Demo

这是「业务部实习生成长导航智能看板」静态 Demo，包含 HRBP、导师、实习生、招聘四类角色视图。

## 本地运行

直接打开：

```text
E:\tencent\intern-growth-station\index.html
```

或用任意静态服务器托管 `intern-growth-station` 目录。

## 公网部署

项目是纯静态文件，可部署到 Vercel、Netlify、GitHub Pages、腾讯云 COS 静态网站等平台。

### Vercel

1. 新建项目并选择 `intern-growth-station` 目录。
2. Framework Preset 选择 `Other`。
3. Build Command 留空，Output Directory 留空或填 `.`。
4. 部署后获得公网链接。

### Netlify

1. New site from Git 或手动拖拽 `intern-growth-station` 目录。
2. Publish directory 填 `.`。
3. Build command 留空。
4. 部署后获得公网链接。

## 可演示能力

- 角色切换：HRBP、导师、实习生、招聘看到不同 AI 摘要和行动包。
- 批次看板：20 名实习生、5 条岗位线、进度、适岗、风险分布。
- 成长导航：30-60-90 阶段路径和个人成长档案。
- AI 模拟：本周摘要、行动包、1:1 议程、学习建议、招聘复盘。
- 协同队列：统一展示需要不同角色处理的事项。
- 导师反馈台：为选中实习生保存结构化反馈，形成时间线。
- 实习生日报：记录每日能量值和卡点，用于生成 1:1 议题。
- 招聘留用池：对高适岗低风险同学标记优先沟通、继续观察或暂缓。
- 风险干预看板：对高风险同学生成干预动作并标记跟进状态。
- 周报导出：一键导出 Markdown 周报，汇总指标、风险、留用池、反馈和日报。
