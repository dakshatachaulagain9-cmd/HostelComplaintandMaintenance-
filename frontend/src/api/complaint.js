import { api } from "./client";
export function getComplaints(search = "") {
  const query = search ? `?search=${encodeURIComponent(search)}` : "";
  return api(`/complaints${query}`);
}
export function getComplaintById(id) {
  return api(`/complaints/${id}`);
}
export function createComplaint(data) {
  return api("/complaints", { method: "POST", body: data });
}
export function updateComplaint(id, data) {
  return api(`/complaints/${id}`, { method: "PUT", body: data });
}
export function updateComplaintStatus(id, status) {
  return api(`/complaints/${id}/status`, { method: "PATCH", body: { status } });
}
export function deleteComplaint(id) {
  return api(`/complaints/${id}`, { method: "DELETE" });
}