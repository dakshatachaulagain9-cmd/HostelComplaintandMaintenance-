import { AppError } from "../utils/AppError.js";
import { validateComplaint } from "../utils/validator.js";
import * as Complaint from "../model/complaintModel.js";
import { removeUpload, uploadPath } from "../utils/files.js";

const STATUSES = ["pending", "in_progress", "resolved"];
const PRIORITIES = ["low", "medium", "urgent"];

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid complaint id", 400);
  }
  return id;
}

function photoPathFrom(req) {
  return req.file ? `complaints/${req.file.filename}` : null;
}

async function getOwnComplaint(req) {
  const complaint = await Complaint.findById(parseId(req.params.id));
  if (
    !complaint ||
    (req.user.role !== "admin" &&
      complaint.hosteller_id !== req.user.hosteller_id)
  ) {
    throw new AppError("Complaint not found", 404);
  }
  return complaint;
}

async function getAllowedComplaint(req) {
  const complaint = await getOwnComplaint(req);
  if (req.user.role !== "admin" && complaint.status !== "pending") {
    throw new AppError("Only pending complaints can be changed", 403);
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
  res.json(await getOwnComplaint(req));
}

export async function getComplaintPhoto(req, res) {
  const complaint = await getOwnComplaint(req);
  if (!complaint.photo_path) {
    throw new AppError("No photo for this complaint", 404);
  }
  res.sendFile(uploadPath(complaint.photo_path));
}

export async function createComplaint(req, res) {
  const photoPath = photoPathFrom(req);
  try {
    const error = validateComplaint(req.body);
    if (error) {
      throw new AppError(error, 400);
    }
    const complaint = await Complaint.create(
      req.user.hosteller_id,
      req.body.title.trim(),
      req.body.category.trim(),
      req.body.description.trim(),
      photoPath,
    );
    res.status(201).json(complaint);
  } catch (err) {
    await removeUpload(photoPath);
    throw err;
  }
}

export async function updateComplaint(req, res) {
  const photoPath = photoPathFrom(req);
  try {
    const error = validateComplaint(req.body);
    if (error) {
      throw new AppError(error, 400);
    }
    const existing = await getAllowedComplaint(req);
    const complaint = await Complaint.update(
      existing.complaint_id,
      req.body.title.trim(),
      req.body.category.trim(),
      req.body.description.trim(),
      photoPath,
    );
    if (!complaint) {
      throw new AppError("Complaint not found", 404);
    }
    if (photoPath) await removeUpload(existing.photo_path);
    res.json(complaint);
  } catch (err) {
    await removeUpload(photoPath);
    throw err;
  }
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

export async function updateComplaintPriority(req, res) {
  const id = parseId(req.params.id);
  const priority = req.body?.priority;
  if (!PRIORITIES.includes(priority)) {
    throw new AppError("Priority must be low, medium or urgent", 400);
  }
  const complaint = await Complaint.updatePriority(id, priority);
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
  await removeUpload(complaint.photo_path);
  res.json({ message: "Complaint deleted", complaint });
}