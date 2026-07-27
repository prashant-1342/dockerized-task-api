const { Pool } = require('pg');

const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function getAll({ done, search } = {}) {
  let query = 'SELECT * FROM tasks WHERE 1=1';
  const params = [];
  if (done !== undefined) {
    params.push(done);
    query += ` AND done = $${params.length}`;
  }
  if (search) {
    params.push(`%${search}%`);
    query += ` AND title ILIKE $${params.length}`;
  }
  const { rows } = await pool.query(query, params);
  return rows.map(r => ({ ...r, done: !!r.done }));
}

async function getById(id) {
  const { rows } = await pool.query('SELECT * FROM tasks WHERE id = $1', [id]);
  if (!rows[0]) return null;
  return { ...rows[0], done: !!rows[0].done };
}

async function create(title) {
  const { rows } = await pool.query(
    'INSERT INTO tasks (title, done) VALUES ($1, false) RETURNING *',
    [title]
  );
  return { ...rows[0], done: !!rows[0].done };
}

async function update(id, { title, done }) {
  const existing = await getById(id);
  if (!existing) return null;
  const newTitle = title !== undefined ? title : existing.title;
  const newDone = done !== undefined ? done : existing.done;
  const { rows } = await pool.query(
    'UPDATE tasks SET title = $1, done = $2 WHERE id = $3 RETURNING *',
    [newTitle, newDone, id]
  );
  return { ...rows[0], done: !!rows[0].done };
}

async function remove(id) {
  const result = await pool.query('DELETE FROM tasks WHERE id = $1', [id]);
  return result.rowCount > 0;
}

async function seedIfEmpty() {
  const { rows } = await pool.query('SELECT COUNT(*) AS count FROM tasks');
  if (Number(rows[0].count) === 0) {
    await pool.query(
      `INSERT INTO tasks (title, done) VALUES
       ('Buy groceries', false),
       ('Finish API assignment', false),
       ('Learn SQL basics', true)`
    );
    console.log('3 example tasks inserted.');
  }
}

module.exports = { getAll, getById, create, update, remove, seedIfEmpty };
