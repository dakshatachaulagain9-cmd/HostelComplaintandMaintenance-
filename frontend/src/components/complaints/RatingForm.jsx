import { useState } from "react";
import { giveFeedback } from "../../api/feedback";

export default function RatingForm({ complaintId }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (rating < 1) {
      setError("Please choose a rating from 1 to 5");
      return;
    }
    setSubmitting(true);
    try {
      await giveFeedback(complaintId, rating, comment.trim());
      setDone({ rating, comment: comment.trim() });
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (done) {
    return (
      <div className="mt-3 rounded-lg bg-[#ddf3e4] px-3 py-2 text-sm text-[#1f6b3a]">
        <p className="font-semibold">Thanks for your rating</p>
        <p className="text-[#b7791f]">
          {"★".repeat(done.rating)}
          {"☆".repeat(5 - done.rating)}
        </p>
        {done.comment && <p className="mt-1">{done.comment}</p>}
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 rounded-lg border border-[#e8d9ac] p-3"
    >
      <p className="text-sm font-semibold text-[#12201d]">Rate this fix</p>
      <div className="mt-1 flex gap-1" role="group" aria-label="Rating">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            aria-pressed={rating === star}
            className={`text-2xl ${
              star <= rating ? "text-[#b7791f]" : "text-[#b8a878]"
            }`}
          >
            {star <= rating ? "★" : "☆"}
          </button>
        ))}
      </div>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        maxLength={500}
        rows={2}
        placeholder="Comment (optional)"
        className="mt-2 w-full rounded-lg border border-[#8f8258] bg-white px-3 py-2 text-sm text-[#12201d] placeholder:text-[#647a73] focus:border-[#4f7a3a] focus:outline-none focus:ring-2 focus:ring-[#4f7a3a]"
      />
      {error && <p className="mt-1 text-sm text-[#b42318]">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="mt-2 rounded-lg bg-[#4f7a3a] px-4 py-2 text-sm font-semibold text-white hover:bg-[#3f632e] disabled:opacity-60"
      >
        {submitting ? "Sending..." : "Send rating"}
      </button>
    </form>
  );
}