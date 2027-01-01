import { api } from "./client";

export function giveFeedback(complaintId, rating, comment) {
  return api(`/complaints/${complaintId}/feedback`, {
    method: "POST",
    body: { rating, comment },
  });
}