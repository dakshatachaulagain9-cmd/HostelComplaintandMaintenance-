const UPLOADS_URL =
  import.meta.env.VITE_UPLOADS_URL || "http://localhost:8000/uploads";

export function uploadUrl(path) {
  if (!path) return "";
  return `${UPLOADS_URL}/${path}`;
}

export function complaintPhotoUrl(complaint) {
  if (!complaint.photo_path) return "";
  return `${import.meta.env.VITE_API_URL}/complaints/${complaint.complaint_id}/photo?v=${encodeURIComponent(complaint.photo_path)}`;
}