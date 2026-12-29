import { Router } from "express";
import { authorize } from "../middleware/authMiddleware.js";
import { uploadPhoto } from "../middleware/upload.js";
import { checkFileSignature } from "../middleware/checkFileSignature.js";
import {
  getComplaints,
  getComplaintById,
  getComplaintPhoto,
  createComplaint,
  updateComplaint,
  updateComplaintStatus,
  updateComplaintPriority,
  deleteComplaint,
} from "../controllers/complaintController.js";

const router = Router();

router.get("/", getComplaints);
router.get("/:id", getComplaintById);
router.get("/:id/photo", getComplaintPhoto);
router.post(
  "/",
  authorize("hosteller"),
  uploadPhoto,
  checkFileSignature,
  createComplaint,
);
router.put(
  "/:id",
  authorize("hosteller", "admin"),
  uploadPhoto,
  checkFileSignature,
  updateComplaint,
);
router.delete("/:id", authorize("hosteller", "admin"), deleteComplaint);
router.patch("/:id/status", authorize("admin"), updateComplaintStatus);
router.patch("/:id/priority", authorize("admin"), updateComplaintPriority);

export default router;