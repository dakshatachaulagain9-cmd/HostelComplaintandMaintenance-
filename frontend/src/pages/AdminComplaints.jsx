import { useEffect, useState } from "react";
import { api } from "../api/client";

const statuses = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
];

export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      const params = new URLSearchParams();
      if (search.trim()) params.set("search", search.trim());
      if (status) params.set("status", status);
      api(`/complaints?${params.toString()}`)
        .then((data) => setComplaints(data))
        .catch((err) => setError(err.message))
        .finally(() => setLoading(false));
    }, 300);
    return () => clearTimeout(timer);
  }, [search, status]);

  async function handleStatusChange(id, nextStatus) {
    setError("");
    try {
      const updated = await api(`/complaints/${id}/status`, {
        method: "PATCH",
        body: { status: nextStatus },
      });
      setComplaints(
        complaints.map((item) =>
          item.complaint_id === id ? { ...item, status: updated.status } : item,
        ),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(id) {
    if (!window.confirm("Delete this complaint?")) return;
    setError("");
    try {
      await api(`/complaints/${id}`, { method: "DELETE" });
      setComplaints(complaints.filter((item) => item.complaint_id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="rounded-[28px] border border-[#244039] bg-[#182b28] p-6 sm:p-8">
      <h1 className="text-3xl font-bold text-[#eef6f3]">All complaints</h1>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <input
          type="search"
          placeholder="Search by title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="h-12 flex-1 rounded-[14px] border border-[#244039] bg-[#101f1d] px-5 text-[#eef6f3] placeholder:text-[#8aa39c]"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="h-12 flex-1 rounded-[14px] border border-[#244039] bg-[#101f1d] px-5 text-[#eef6f3]"
        >
          <option value="">All status</option>
          {statuses.map((item) => (
            <option key={item.value} value={item.value}>
              {item.label}
            </option>
          ))}
        </select>
      </div>

      {error && <p className="mt-4 text-[#ef4b52]">{error}</p>}

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[720px] text-left">
          <thead>
            <tr className="border-b border-[#244039] text-sm text-[#9cc9bb]">
              <th className="px-2 py-3 font-semibold">Hosteller</th>
              <th className="px-2 py-3 font-semibold">Category</th>
              <th className="px-2 py-3 font-semibold">Problem</th>
              <th className="px-2 py-3 font-semibold">Status</th>
              <th className="px-2 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {complaints.map((item) => (
              <tr key={item.complaint_id} className="border-b border-[#244039]">
                <td className="px-2 py-3 text-[#eef6f3]">
                  {item.hosteller_name}
                </td>
                <td className="px-2 py-3 text-[#eef6f3]">{item.category}</td>
                <td className="px-2 py-3 text-[#eef6f3]">{item.title}</td>
                <td className="px-2 py-3">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(item.complaint_id, e.target.value)
                    }
                    className="rounded-[10px] border border-[#244039] bg-[#101f1d] px-3 py-2 text-[#eef6f3]"
                  >
                    {statuses.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-3">
                  <button
                    type="button"
                    onClick={() => handleDelete(item.complaint_id)}
                    className="rounded-[10px] border border-[#4a1f27] px-3 py-2 text-sm font-semibold text-[#f0636f]"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="mt-4 text-[#9cc9bb]">Loading complaints...</p>}
        {!loading && complaints.length === 0 && (
          <p className="mt-4 text-[#9cc9bb]">No complaints found.</p>
        )}
      </div>
    </div>
  );
}