import pool from "../config/db.js";

export async function createHostellersTable() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS hosteller (
      hosteller_id SERIAL PRIMARY KEY,
      name VARCHAR(50) NOT NULL,
      email VARCHAR(50) UNIQUE NOT NULL,
      phone CHAR(10),
      password_hash TEXT NOT NULL,
      role VARCHAR(20) NOT NULL DEFAULT 'hosteller',
      created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    )
  `);

  await pool.query(`
    ALTER TABLE hosteller
    ADD COLUMN IF NOT EXISTS role VARCHAR(20) NOT NULL DEFAULT 'hosteller'
  `);

  await pool.query(`
    ALTER TABLE hosteller
    ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  `);
}

const PUBLIC_COLUMNS = "hosteller_id, name, email, phone, role, created_at";

export async function findByEmail(email) {
  const result = await pool.query(
    "SELECT * FROM hosteller WHERE email = $1",
    [email],
  );
  return result.rows[0];
}

export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM hosteller WHERE hosteller_id = $1`,
    [id],
  );
  return result.rows[0];
}

export async function createHosteller(name, email, phone, passwordHash) {
  const result = await pool.query(
    `INSERT INTO hosteller (name, email, phone, password_hash)
     VALUES ($1, $2, $3, $4)
     RETURNING ${PUBLIC_COLUMNS}`,
    [name, email, phone, passwordHash],
  );
  return result.rows[0];
}

export async function upsertAdmin(name, email, passwordHash) {
  await pool.query(
    `INSERT INTO hosteller (name, email, password_hash, role)
VALUES ($1, $2, $3, 'admin')
ON CONFLICT (email) DO UPDATE SET role = 'admin'`,
    [name, email, passwordHash],
  );
}

export async function findAllUsers() {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM hosteller ORDER BY hosteller_id`,
  );
  return result.rows;
}

export async function findAvatarPath(id) {
  const result = await pool.query(
    "SELECT avatar_path FROM hosteller WHERE hosteller_id = $1",
    [id],
  );
  return result.rows[0]?.avatar_path;
}

export async function setAvatar(id, avatarPath) {
  const result = await pool.query(
    `UPDATE hosteller SET avatar_path = $1 WHERE hosteller_id = $2
     RETURNING ${PUBLIC_COLUMNS}`,
    [avatarPath, id],
  );
  return result.rows[0];
}