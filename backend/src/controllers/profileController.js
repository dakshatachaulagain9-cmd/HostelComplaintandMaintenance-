import { AppError } from "../utils/AppError.js";
import { findAvatarPath, setAvatar } from "../model/hostellerModel.js";
import { removeUpload } from "../utils/files.js";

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