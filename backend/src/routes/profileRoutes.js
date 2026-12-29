import { Router } from "express";
import { uploadAvatar } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  deleteAvatar,
  updateAvatar,
  updateDetails,
} from "../controllers/profileController.js";

const router = Router();

router.put("/", updateDetails);
router.put("/avatar", uploadAvatar, checkFileSignature, updateAvatar);
router.delete("/avatar", deleteAvatar);

export default router;