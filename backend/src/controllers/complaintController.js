import { AppError } from "../utils/AppError.js";
import { validateComplaint } from "../utils/validator.js";
import * as Complaint from "../model/complaintModel.js";
const STATUSES = ["pending", "in_progress", "resolved"];
function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid complaint id", 400);
  }
  return id;
}
async function getAllowedComplaint(req) {
  const complaint = await Complaint.findById(parseId(req.params.id));
  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }
  if (req.user.role !== "admin") {
    if (complaint.hosteller_id !== req.user.hosteller_id) {
      throw new AppError("Complaint not found", 404);
    }
    if (complaint.status !== "pending") {
      throw new AppError("Only pending complaints can be changed", 403);
    }
  }
  return complaint;
}
export async function getComplaints(req, res) {
  const { status, search } = req.query;
  const hostellerId =
    req.user.role === "admin" ? undefined : req.user.hosteller_id;
  const complaints = await Complaint.findAll({ status, search, hostellerId });
  res.json(complaints);
}
export async function getComplaintById(req, res) {
  const complaint = await Complaint.findById(parseId(req.params.id));
  if (
    !complaint ||
    (req.user.role !== "admin" &&
      complaint.hosteller_id !== req.user.hosteller_id)
  ) {
    throw new AppError("Complaint not found", 404);
  }
  res.json(complaint);
}
export async function createComplaint(req, res) {
  const error = validateComplaint(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const complaint = await Complaint.create(
    req.user.hosteller_id,
    req.body.title.trim(),
    req.body.category.trim(),
    req.body.description.trim(),
  );
  res.status(201).json(complaint);
}
export async function updateComplaint(req, res) {
  const id = parseId(req.params.id);
  const error = validateComplaint(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  await getAllowedComplaint(req);
  const complaint = await Complaint.update(
    id,
    req.body.title.trim(),
    req.body.category.trim(),
    req.body.description.trim(),
  );
  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }
  res.json(complaint);
}
export async function updateComplaintStatus(req, res) {
  const id = parseId(req.params.id);
  const status = req.body?.status;
  if (!STATUSES.includes(status)) {
    throw new AppError("Status must be pending, in_progress or resolved", 400);
  }
  const complaint = await Complaint.updateStatus(id, status);
  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }
  res.json(complaint);
}
export async function deleteComplaint(req, res) {
  await getAllowedComplaint(req);
  const complaint = await Complaint.remove(parseId(req.params.id));
  if (!complaint) {
    throw new AppError("Complaint not found", 404);
  }
  res.json({ message: "Complaint deleted", complaint });
}