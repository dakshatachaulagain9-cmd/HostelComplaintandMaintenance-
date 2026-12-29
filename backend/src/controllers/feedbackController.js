import { AppError } from "../utils/AppError.js";
import * as Complaint from "../model/complaintModel.js";
import * as Feedback from "../model/feedbackModel.js";

export async function giveFeedback(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    throw new AppError("Invalid complaint id", 400);
  }

  const rating = Number(req.body?.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    throw new AppError("Rating must be a whole number from 1 to 5", 400);
  }

  let comment = req.body?.comment;
  if (comment !== undefined && comment !== null) {
    if (typeof comment !== "string" || comment.trim().length > 500) {
      throw new AppError("Comment must be 500 characters or less", 400);
    }
    comment = comment.trim() || null;
  } else {
    comment = null;
  }

  const complaint = await Complaint.findById(id);
  if (!complaint || complaint.hosteller_id !== req.user.hosteller_id) {
    throw new AppError("Complaint not found", 404);
  }
  if (complaint.status !== "resolved") {
    throw new AppError("You can rate only a resolved complaint", 400);
  }
  if (await Feedback.findByComplaint(id)) {
    throw new AppError("You have already rated this complaint", 409);
  }

  const feedback = await Feedback.createFeedback(
    id,
    req.user.hosteller_id,
    rating,
    comment,
  );
  res.status(201).json(feedback);
}