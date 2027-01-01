import { ensureDatabase, testConnection } from "./db.js";
import { createHostellersTable } from "../model/hostellerModel.js";
import { createComplaintsTable, seedComplaints } from "../model/complaintModel.js";
import { createFeedbackTable } from "../model/feedbackModel.js";
import { seedAdmin } from "./seedAdmin.js";
export async function initDb() {
  await ensureDatabase();
  await testConnection();
  await createHostellersTable();
  await createComplaintsTable();
  await createFeedbackTable();
  await seedComplaints();
  await seedAdmin();
}