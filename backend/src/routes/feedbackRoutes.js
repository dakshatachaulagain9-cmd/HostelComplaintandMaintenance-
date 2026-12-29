import { Router } from "express";
import { authorize } from "../middleware/authMiddleware.js";
import { giveFeedback } from "../controllers/feedbackController.js";

const router = Router();

router.post("/:id/feedback", authorize("hosteller"), giveFeedback);

export default router;