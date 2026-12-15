import { Router } from "express";
import {
  getComplaints,getComplaintById,createComplaint,updateComplaint,updateComplaintStatus,deleteComplaint,} from "../controllers/complaintController.js";

const router = Router();

router.get("/", getComplaints);
router.get("/:id", getComplaintById);
router.post("/", createComplaint);
router.put("/:id", updateComplaint);
router.patch("/:id/status", updateComplaintStatus);
router.delete("/:id", deleteComplaint);

export default router;