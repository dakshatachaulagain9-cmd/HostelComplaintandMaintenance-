import pool from "../config/db.js";

export async function createComplaintsTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS complaint (
      complaint_id SERIAL PRIMARY KEY,
      hosteller_id INTEGER NOT NULL REFERENCES hosteller(hosteller_id) ON DELETE CASCADE,
      title VARCHAR(100) NOT NULL,
      category VARCHAR(50) NOT NULL,
      description TEXT NOT NULL,
      status VARCHAR(20) NOT NULL DEFAULT 'pending',
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
  await pool.query(
    "ALTER TABLE complaint ADD COLUMN IF NOT EXISTS photo_path VARCHAR(255)",
  );
  await pool.query(
    "ALTER TABLE complaint ADD COLUMN IF NOT EXISTS priority VARCHAR(10) NOT NULL DEFAULT 'medium'",
  );
  await pool.query(`
    CREATE UNIQUE INDEX IF NOT EXISTS complaint_hosteller_title_unique
    ON complaint (hosteller_id, LOWER(title))
  `);
}

export async function seedComplaints() {
  const result = await pool.query(
    "SELECT COUNT(*)::int AS count FROM complaint",
  );
  const hosteller = await pool.query(
    "SELECT hosteller_id FROM hosteller ORDER BY hosteller_id LIMIT 1",
  );
  if (result.rows[0].count === 0 && hosteller.rows[0]) {
    await pool.query(
      "INSERT INTO complaint (hosteller_id, title, category, description, status) VALUES ($1, $2, $3, $4, $5), ($1, $6, $7, $8, $9), ($1, $10, $11, $12, $13)",
      [
        hosteller.rows[0].hosteller_id,
        "Fan not working",
        "Electricity",
        "The ceiling fan in my room stopped working.",
        "pending",
        "Tap is leaking",
        "Plumbing",
        "The bathroom tap leaks all day.",
        "in_progress",
        "Broken chair",
        "Furniture",
        "The study chair has a broken leg.",
        "resolved",
      ],
    );
  }
}

export async function findAll({ status, search, hostellerId } = {}) {
  const conditions = [];
  const values = [];
  if (typeof status === "string" && status.trim()) {
    values.push(status.trim().toLowerCase());
    conditions.push(`LOWER(complaint.status) = $${values.length}`);
  }
  if (typeof search === "string" && search.trim()) {
    values.push(`%${search.trim().toLowerCase()}%`);
    conditions.push(`LOWER(complaint.title) LIKE $${values.length}`);
  }
  if (hostellerId) {
    values.push(hostellerId);
    conditions.push(`complaint.hosteller_id = $${values.length}`);
  }
  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const result = await pool.query(
    `SELECT complaint.*, hosteller.name AS hosteller_name,
            hosteller.block, hosteller.room_number,
            feedback.rating, feedback.comment AS feedback_comment
     FROM complaint
     JOIN hosteller ON hosteller.hosteller_id = complaint.hosteller_id
     LEFT JOIN feedback ON feedback.complaint_id = complaint.complaint_id
     ${where} ORDER BY complaint.complaint_id`,
    values,
  );
  return result.rows;
}

export async function findById(id) {
  const result = await pool.query(
    "SELECT * FROM complaint WHERE complaint_id = $1",
    [id],
  );
  return result.rows[0];
}

export async function create(hostellerId, title, category, description, photoPath = null) {
  const result = await pool.query(
    "INSERT INTO complaint (hosteller_id, title, category, description, photo_path) VALUES ($1, $2, $3, $4, $5) RETURNING *",
    [hostellerId, title, category, description, photoPath],
  );
  return result.rows[0];
}

export async function update(id, title, category, description, photoPath = null) {
  const result = await pool.query(
    "UPDATE complaint SET title = $1, category = $2, description = $3, photo_path = COALESCE($4, photo_path) WHERE complaint_id = $5 RETURNING *",
    [title, category, description, photoPath, id],
  );
  return result.rows[0];
}

export async function updateStatus(id, status) {
  const result = await pool.query(
    "UPDATE complaint SET status = $1 WHERE complaint_id = $2 RETURNING *",
    [status, id],
  );
  return result.rows[0];
}

export async function remove(id) {
  const result = await pool.query(
    "DELETE FROM complaint WHERE complaint_id = $1 RETURNING *",
    [id],
  );
  return result.rows[0];
}

export async function updatePriority(id, priority) {
  const result = await pool.query(
    "UPDATE complaint SET priority = $1 WHERE complaint_id = $2 RETURNING *",
    [priority, id],
  );
  return result.rows[0];
}