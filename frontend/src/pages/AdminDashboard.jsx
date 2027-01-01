import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const statusLabels = {
  pending: "Pending",
  in_progress: "In progress",
  resolved: "Resolved",
};

const statusColors = {
  pending: "bg-[#ffebdd] text-[#9a4a12]",
  in_progress: "bg-[#e1eeff] text-[#1d4f91]",
  resolved: "bg-[#ddf3e4] text-[#1f6b3a]",
};

const panel = "rounded-2xl border border-[#e8d9ac] bg-[#fff9e8] p-4";

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadComplaints() {
      try {
        const res = await fetch(`${API_URL}/complaints`, {
          credentials: "include",
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.message || "Could not load complaints");
        const list = Array.isArray(data)
          ? data
          : data.complaints || data.data || [];
        setComplaints(list);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    loadComplaints();
  }, []);

  const count = (status) =>
    complaints.filter((item) => item.status === status).length;

  const ratings = complaints
    .map((item) => Number(item.rating))
    .filter(Boolean);
  const averageRating = ratings.length
    ? `${(ratings.reduce((sum, r) => sum + r, 0) / ratings.length).toFixed(1)} / 5`
    : "-";

  const stats = [
    { value: complaints.length, label: "Total complaints" },
    { value: count("pending"), label: "Pending" },
    { value: count("in_progress"), label: "In progress" },
    { value: count("resolved"), label: "Resolved" },
    { value: averageRating, label: "Average rating" },
  ];

  const categories = Object.entries(
    complaints.reduce((all, item) => {
      all[item.category] = (all[item.category] || 0) + 1;
      return all;
    }, {})
  ).sort((a, b) => b[1] - a[1]);

  const recent = [...complaints]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  if (loading) {
    return <p className="text-[#354a43]">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-[#b42318]">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-2xl font-bold text-[#12201d]">Admin dashboard</h1>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#e8d9ac] bg-[#fff9e8] px-4 py-3"
          >
            <p className="text-2xl font-bold text-[#12201d]">{stat.value}</p>
            <p className="mt-0.5 text-sm text-[#354a43]">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className={panel}>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#12201d]">Recent complaints</h2>
            <Link
              to="/admin/complaints"
              className="rounded-lg px-3 py-2 text-sm font-semibold text-[#3f632e] hover:underline"
            >
              View all
            </Link>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {recent.length === 0 && (
              <p className="text-sm text-[#354a43]">No complaints yet.</p>
            )}
            {recent.map((item) => (
              <div
                key={item.complaint_id}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#fcf1d0] px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#12201d]">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-[#354a43]">
                    <span className="capitalize">{item.hosteller_name}</span>, {item.category}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusColors[item.status]}`}
                >
                  {statusLabels[item.status]}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className={panel}>
          <h2 className="text-lg font-bold text-[#12201d]">Complaints by category</h2>
          <div className="mt-3 flex flex-col gap-3">
            {categories.length === 0 && (
              <p className="text-sm text-[#354a43]">No complaints yet.</p>
            )}
            {categories.map(([name, total]) => (
              <div key={name} className="flex items-center gap-3">
                <p className="w-28 truncate text-sm text-[#12201d]">{name}</p>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#f8e8b8]">
                  <div
                    className="h-2 rounded-full bg-[#4f7a3a]"
                    style={{ width: `${(total / complaints.length) * 100}%` }}
                  />
                </div>
                <p className="w-6 text-right text-sm font-bold text-[#12201d]">
                  {total}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}