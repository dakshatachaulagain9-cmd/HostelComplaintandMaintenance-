import { AppError } from "../utils/AppError.js";
import {
  findAvatarPath,
  setAvatar,
  updateHosteller,
} from "../model/hostellerModel.js";
import { removeUpload } from "../utils/files.js";

const BLOCKS = ["A", "B", "C"];

export async function updateDetails(req, res) {
  const name = (req.body?.name ?? "").trim();
  const phone = (req.body?.phone ?? "").trim();
  const block = (req.body?.block ?? "").trim();
  const roomNumber = (req.body?.room_number ?? "").trim();
  if (name.length < 2 || name.length > 50) {
    throw new AppError("Name must be 2 to 50 characters", 400);
  }
  if (phone && !/^\d{10}$/.test(phone)) {
    throw new AppError("Phone number must be 10 digits", 400);
  }
  if (block && !BLOCKS.includes(block)) {
    throw new AppError("Block must be A, B or C", 400);
  }
  if (!block && req.user.role !== "admin") {
    throw new AppError("Please choose your block", 400);
  }
  if (roomNumber && !/^[A-Za-z0-9-]{1,6}$/.test(roomNumber)) {
    throw new AppError("Room number can have up to 6 letters or digits", 400);
  }
  const user = await updateHosteller(
    req.user.hosteller_id,
    name,
    phone || null,
    block || null,
    roomNumber || null,
  );
  res.json({ message: "Details updated", user });
}

export async function updateAvatar(req, res) {
  if (!req.file) {
    throw new AppError("Choose an image to upload", 400);
  }
  const id = req.user.hosteller_id;
  const newPath = `avatars/${req.file.filename}`;
  let oldPath;
  let user;
  try {
    oldPath = await findAvatarPath(id);
    user = await setAvatar(id, newPath);
  } catch (error) {
    await removeUpload(newPath);
    throw error;
  }
  await removeUpload(oldPath);
  res.json({ message: "Profile picture updated", user });
}

export async function deleteAvatar(req, res) {
  const id = req.user.hosteller_id;
  const oldPath = await findAvatarPath(id);
  const user = await setAvatar(id, null);
  await removeUpload(oldPath);
  res.json({ message: "Profile picture removed", user });
}