import { useEffect, useState } from "react";
import { api } from "../api/client";

const statuses = [
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
];

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "urgent", label: "Urgent" },
];

const statusOrder = { pending: 1, in_progress: 2, resolved: 3 };
const priorityOrder = { urgent: 1, medium: 2, low: 3 };

const statusColors = {
  pending: "bg-[#fef3c7] text-[#92400e]",
  in_progress: "bg-[#e1eeff] text-[#1d4f91]",
  resolved: "bg-[#ddf3e4] text-[#1f6b3a]",
};

const priorityColors = {
  low: "bg-[#eef0ec] text-[#52665f]",
  medium: "bg-[#fff1c9] text-[#7a5a0c]",
  urgent: "bg-[#fde8e4] text-[#b42318]",
};

const field =
  "rounded-[14px] border border-[#8f8258] bg-[#ffffff] text-[#12201d] focus:border-[#4f7a3a] focus:outline-none focus:ring-2 focus:ring-[#4f7a3a]";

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

  async function handlePriorityChange(id, nextPriority) {
    setError("");
    try {
      const updated = await api(`/complaints/${id}/priority`, {
        method: "PATCH",
        body: { priority: nextPriority },
      });
      setComplaints(
        complaints.map((item) =>
          item.complaint_id === id
            ? { ...item, priority: updated.priority }
            : item,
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

  const sorted = [...complaints].sort(
    (a, b) =>
      statusOrder[a.status] - statusOrder[b.status] ||
      priorityOrder[a.priority] - priorityOrder[b.priority] ||
      new Date(a.created_at) - new Date(b.created_at),
  );

  return (
    <div className="rounded-[28px] border border-[#e8d9ac] bg-[#fff9e8] p-6 sm:p-8">
      <h1 className="text-3xl font-bold text-[#12201d]">All complaints</h1>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <label className="flex flex-1 flex-col gap-2 text-sm font-semibold text-[#12201d]">
          Search
          <input
            type="search"
            placeholder="Search by title"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={`h-12 px-5 font-normal placeholder:text-[#647a73] ${field}`}
          />
        </label>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#12201d] sm:w-48">
          Status
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className={`h-12 px-5 font-normal ${field}`}
          >
            <option value="">All statuses</option>
            {statuses.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && <p className="mt-4 text-[#b42318]">{error}</p>}

      <div className="mt-5 overflow-x-auto">
        <table className="w-full min-w-[1100px] text-left">
          <thead>
            <tr className="border-b border-[#e8d9ac] text-sm text-[#354a43]">
              <th className="px-2 py-3 font-semibold">Hosteller</th>
              <th className="px-2 py-3 font-semibold">Room</th>
              <th className="px-2 py-3 font-semibold">Category</th>
              <th className="px-2 py-3 font-semibold">Problem</th>
              <th className="px-2 py-3 font-semibold">Reported</th>
              <th className="px-2 py-3 font-semibold">Priority</th>
              <th className="px-2 py-3 font-semibold">Status</th>
              <th className="px-2 py-3 font-semibold">Rating</th>
              <th className="px-2 py-3 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {sorted.map((item) => (
              <tr key={item.complaint_id} className="border-b border-[#e8d9ac]">
                <td className="px-2 py-3 capitalize text-[#12201d]">{item.hosteller_name}</td>
                <td className="px-2 py-3 text-[#12201d]">
                  {item.block && item.room_number
                    ? `${item.block}-${item.room_number}`
                    : "-"}
                </td>
                <td className="px-2 py-3 text-[#12201d]">{item.category}</td>
                <td className="px-2 py-3 text-[#12201d]">{item.title}</td>
                <td className="px-2 py-3 text-[#12201d]">
                  {new Date(item.created_at).toLocaleDateString("en-GB", {
                    day: "numeric",
                    month: "short",
                  })}
                </td>
                <td className="px-2 py-3">
                  <select
                    aria-label={`Priority of ${item.title}`}
                    value={item.priority}
                    onChange={(e) =>
                      handlePriorityChange(item.complaint_id, e.target.value)
                    }
                    className={`rounded-[10px] border border-[#8f8258] px-3 py-2 font-semibold ${priorityColors[item.priority]}`}
                  >
                    {priorities.map((p) => (
                      <option key={p.value} value={p.value}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-3">
                  <select
                    aria-label={`Status of ${item.title}`}
                    value={item.status}
                    onChange={(e) =>
                      handleStatusChange(item.complaint_id, e.target.value)
                    }
                    className={`rounded-[10px] border border-[#8f8258] px-3 py-2 font-semibold ${statusColors[item.status]}`}
                  >
                    {statuses.map((s) => (
                      <option key={s.value} value={s.value}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </td>
                <td className="px-2 py-3 text-[#12201d]">
                  {item.rating ? (
                    <div>
                      <p
                        className="text-[#b7791f]"
                        aria-label={`${item.rating} out of 5`}
                      >
                        {"★".repeat(item.rating)}
                        {"☆".repeat(5 - item.rating)}
                      </p>
                      {item.feedback_comment && (
                        <p className="mt-1 max-w-[200px] text-xs text-[#354a43]">
                          {item.feedback_comment}
                        </p>
                      )}
                    </div>
                  ) : (
                    "-"
                  )}
                </td>
                <td className="px-2 py-3">
                  <button
                    type="button"
                    onClick={() => handleDelete(item.complaint_id)}
                    className="rounded-[10px] border border-[#b42318] px-3 py-2 text-sm font-semibold text-[#b42318] hover:bg-[#fde8e4]"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {loading && <p className="mt-4 text-[#354a43]">Loading complaints...</p>}
        {!loading && complaints.length === 0 && (
          <p className="mt-4 text-[#354a43]">No complaints found.</p>
        )}
      </div>
    </div>
  );
}