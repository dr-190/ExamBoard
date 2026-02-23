const express = require('express');
const path = require('path');
const examsRouter = require('./api/exams');

const app = express();
const PORT = process.env.PORT || 3000;

// 中间件
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// API路由
app.use('/api', examsRouter);

// 所有未匹配的路由返回前端页面（用于SPA风格，但这里简单返回index）
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});