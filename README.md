# 高中考试看板

## 本地运行
1. 安装 Node.js (v16+)
2. 克隆本项目，在项目目录执行：
   ```
   npm install
   npm start
   ```
3. 打开浏览器访问 `http://localhost:3000`

## 数据存储
默认使用 SQLite 数据库文件 `database/exams.db`，无需额外配置。
如需使用 Neon PostgreSQL，请设置环境变量 `DATABASE_URL` 并安装 `@neondatabase/serverless`。

## 功能特点
- 超大实时时钟
- 考试卡片倒计时变色
- 自动结束考试移至底部
- 音频+通知提醒（需用户允许）
- 科目模板支持自定义
- 导出/导入JSON备份
- 云端保存（通过API）