import pool from "./db";

async function createTable() {
  try {
    await pool.query(`
        CREATE TABLE weather (
        id SERIAL PRIMARY KEY,
        city VARCHAR(100),
        temp FLOAT,
        fetched_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP);`);
    await pool.query(`
        CREATE INDEX idx_city ON weather(city);`);
  } catch (error) {
    console.error("Error creating tables:", error);
    process.exit(1);
  }
}

createTable();
