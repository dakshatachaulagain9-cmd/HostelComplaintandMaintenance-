import { api } from "./client";

export function getHostellers() {
  return api("/hostellers");
}

export function deleteHosteller(id) {
  return api(`/hostellers/${id}`, { method: "DELETE" });
}