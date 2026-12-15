import { Router } from "express";
import { authorize } from "../middleware/authMiddleware.js";
import {
  getComplaints,getComplaintById,createComplaint,updateComplaint,updateComplaintStatus,deleteComplaint,} from "../controllers/complaintController.js";

const router = Router();

router.get("/", getComplaints);
router.get("/:id", getComplaintById);
router.post("/", authorize("hosteller"), createComplaint);
router.put("/:id", authorize("hosteller", "admin"), updateComplaint);
router.delete("/:id", authorize("hosteller", "admin"), deleteComplaint);
router.patch("/:id/status", authorize("admin"), updateComplaintStatus);
export default router;