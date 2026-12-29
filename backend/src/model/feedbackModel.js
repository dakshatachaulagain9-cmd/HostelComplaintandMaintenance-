import pool from "../config/db.js";

export async function createFeedbackTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS feedback (
      feedback_id SERIAL PRIMARY KEY,
      complaint_id INTEGER NOT NULL UNIQUE REFERENCES complaint(complaint_id) ON DELETE CASCADE,
      hosteller_id INTEGER NOT NULL REFERENCES hosteller(hosteller_id) ON DELETE CASCADE,
      rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
      comment TEXT,
      created_at TIMESTAMP NOT NULL DEFAULT NOW()
    )
  `);
}

export async function findByComplaint(complaintId) {
  const result = await pool.query(
    "SELECT * FROM feedback WHERE complaint_id = $1",
    [complaintId],
  );
  return result.rows[0];
}

export async function createFeedback(complaintId, hostellerId, rating, comment) {
  const result = await pool.query(
    "INSERT INTO feedback (complaint_id, hosteller_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING *",
    [complaintId, hostellerId, rating, comment],
  );
  return result.rows[0];
}