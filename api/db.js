// api/db.js
const sqlite3 = require('sqlite3').verbose();
const { open } = require('sqlite');
const path = require('path');

let db = null;

async function getDb() {
  if (db) return db;

  // 如果设置了 DATABASE_URL，使用 Neon (PostgreSQL)
  if (process.env.DATABASE_URL) {
    const { Pool } = require('@neondatabase/serverless');
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });

    // 包装一个兼容 sqlite 接口的简单对象（仅用于本项目需要的查询）
    const neonDb = {
      async all(sql, params = []) {
        const res = await pool.query(sql, params);
        return res.rows;
      },
      async get(sql, params = []) {
        const res = await pool.query(sql, params);
        return res.rows[0];
      },
      async run(sql, params = []) {
        const res = await pool.query(sql, params);
        return { lastID: res.rows[0]?.id }; // 注意 PostgreSQL 的 INSERT 返回 ID 的方式不同，下面会处理
      },
      async exec(sql) {
        await pool.query(sql);
      }
    };

    // 确保表存在
    await neonDb.exec(`
      CREATE TABLE IF NOT EXISTS exams (
        id SERIAL PRIMARY KEY,
        name TEXT NOT NULL,
        message TEXT,
        start_time BIGINT NOT NULL,
        end_time BIGINT NOT NULL
      );
    `);

    db = neonDb;
    return db;
  }

  // 否则使用 SQLite（本地开发）
  const dbPath = path.join(__dirname, '../database/exams.db');
  const sqliteDb = await open({
    filename: dbPath,
    driver: sqlite3.Database
  });

  await sqliteDb.exec(`
    CREATE TABLE IF NOT EXISTS exams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      message TEXT,
      start_time INTEGER NOT NULL,
      end_time INTEGER NOT NULL
    );
  `);

  db = sqliteDb;
  return db;
}

module.exports = { getDb };