import { Router } from "express";
import { authorize } from "../middleware/authMiddleware.js";
import {
  getComplaints,getComplaintById,createComplaint,updateComplaint,deleteComplaint,} from "../controllers/complaintController.js";

const router = Router();

router.get("/", getComplaints);
router.get("/:id", getComplaintById);
router.post("/", authorize("hosteller"), createComplaint);
router.put("/:id", authorize("admin"), updateComplaint);
router.delete("/:id", authorize("admin"), deleteComplaint);

export default router;