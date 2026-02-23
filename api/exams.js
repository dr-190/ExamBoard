// POST /api/exam
router.post('/exam', async (req, res) => {
  const { name, message, start, end } = req.body;
  if (!name || start == null || end == null) {
    return res.status(400).json({ error: '缺少必要字段' });
  }
  try {
    const db = await getDb();
    // 判断是否是 Neon（有 run 方法但无 lastID 兼容，我们统一使用 query 方式）
    if (process.env.DATABASE_URL) {
      const result = await db.all(
        'INSERT INTO exams (name, message, start_time, end_time) VALUES ($1, $2, $3, $4) RETURNING id, name, message, start_time, end_time',
        [name, message, start, end]
      );
      const inserted = result[0];
      return res.status(201).json({
        id: inserted.id,
        name: inserted.name,
        message: inserted.message,
        start: inserted.start_time,
        end: inserted.end_time
      });
    } else {
      // SQLite 方式
      const result = await db.run(
        'INSERT INTO exams (name, message, start_time, end_time) VALUES (?, ?, ?, ?)',
        [name, message, start, end]
      );
      const inserted = await db.get(
        'SELECT id, name, message, start_time, end_time FROM exams WHERE id = ?',
        result.lastID
      );
      res.status(201).json({
        id: inserted.id,
        name: inserted.name,
        message: inserted.message,
        start: inserted.start_time,
        end: inserted.end_time
      });
    }
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: '数据库错误' });
  }
});