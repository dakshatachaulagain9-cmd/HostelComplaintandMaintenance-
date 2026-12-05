import { ensureDatabase, testConnection } from "./db.js";
import { createHostellersTable } from "../model/hostellerModel.js";

export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createHostellersTable();
}