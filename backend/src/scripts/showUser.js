import pool from "../config/db.js";
try {
  const result = await pool.query(
    "SELECT hosteller_id, name, email, phone, password_hash FROM hosteller ORDER BY hosteller_id",
  );
  console.table(result.rows);
} finally {
  await pool.end();
}