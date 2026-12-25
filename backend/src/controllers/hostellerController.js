import { AppError } from "../utils/AppError.js";
import { removeUpload } from "../utils/files.js";
import {
  findAllUsers,
  findById,
  removeHosteller,
} from "../model/hostellerModel.js";
import * as Complaint from "../model/complaintModel.js";

function parseId(value) {
  const id = Number(value);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid hosteller id", 400);
  }
  return id;
}

export async function getHostellers(req, res) {
  res.json(await findAllUsers());
}

export async function deleteHosteller(req, res) {
  const id = parseId(req.params.id);
  if (id === req.user.hosteller_id) {
    throw new AppError("You cannot delete your own account", 400);
  }
  const hosteller = await findById(id);
  if (!hosteller) {
    throw new AppError("Hosteller not found", 404);
  }
  if (hosteller.role === "admin") {
    throw new AppError("Admin accounts cannot be deleted", 403);
  }
  const complaints = await Complaint.findAll({ hostellerId: id });
  await removeHosteller(id);
  await removeUpload(hosteller.avatar_path);
  for (const complaint of complaints) {
    await removeUpload(complaint.photo_path);
  }
  res.json({ message: "Hosteller deleted", hosteller });
}