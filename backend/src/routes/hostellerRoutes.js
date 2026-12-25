import { Router } from "express";
import { protect, authorize } from "../middleware/authMiddleware.js";
import {
  getHostellers,
  deleteHosteller,
} from "../controllers/hostellerController.js";

const router = Router();

router.use(protect, authorize("admin"));

router.get("/", getHostellers);
router.delete("/:id", deleteHosteller);

export default router;