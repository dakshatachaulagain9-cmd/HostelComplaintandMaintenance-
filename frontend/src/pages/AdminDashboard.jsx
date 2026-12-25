import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const API_URL = import.meta.env.VITE_API_URL;

const blocks = [
  { name: "Block A", rooms: [201, 202, 203, 204, 205, 206], red: [204] },
  { name: "Block B", rooms: [101, 102, 103, 104, 105, 106], red: [] },
  { name: "Block C", rooms: [301, 302, 303, 304, 305, 306], amber: [305] },
];

const staff = [
  { name: "Ramesh", jobs: 2 },
  { name: "Sita", jobs: 1 },
  { name: "Bikash", jobs: 0 },
];

const statusLabels = {
  pending: "Pending",
  in_progress: "In progress",
  resolved: "Resolved",
};

const statusColors = {
  pending: "bg-[#3a2a2a] text-[#f2a883]",
  in_progress: "bg-[#493421] text-[#f5b675]",
  resolved: "bg-[#1a3a31] text-[#2fa876]",
};

function roomClass(block, room) {
  if (block.red?.includes(room)) return "bg-[#e04b4b] font-bold text-white";
  if (block.amber?.includes(room))
    return "bg-[#4a3016] font-bold text-[#f59e2b]";
  return "bg-[#1a3a31] font-medium text-[#2fa876]";
}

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

  const stats = [
    { value: complaints.length, label: "Total complaints" },
    { value: count("pending"), label: "Pending" },
    { value: count("in_progress"), label: "In progress" },
    { value: count("resolved"), label: "Resolved" },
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
    return <p className="text-[#9cc9bb]">Loading dashboard...</p>;
  }

  if (error) {
    return <p className="text-[#f2a883]">{error}</p>;
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="overflow-hidden rounded-xl border border-[#244039] bg-[#182b28]"
          >
            <div className="h-[3px] bg-[#f2936b]" />
            <div className="px-4 pb-3 pt-3">
              <p className="text-2xl font-bold text-[#eef6f3]">{stat.value}</p>
              <p className="mt-0.5 text-sm text-[#9cc9bb]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-[#eef6f3]">
              Recent complaints
            </h2>
            <Link
              to="/admin/complaints"
              className="text-sm font-semibold text-[#70c4ae]"
            >
              View all
            </Link>
          </div>
          <div className="mt-3 flex flex-col gap-2">
            {recent.length === 0 && (
              <p className="text-sm text-[#9cc9bb]">No complaints yet.</p>
            )}
            {recent.map((item) => (
              <div
                key={item.complaint_id}
                className="flex items-center justify-between gap-3 rounded-xl bg-[#12211e] px-3 py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#eef6f3]">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-[#9cc9bb]">
                    {item.hosteller_name} · {item.category}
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

        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <h2 className="text-lg font-bold text-[#eef6f3]">
            Complaints by category
          </h2>
          <div className="mt-3 flex flex-col gap-3">
            {categories.length === 0 && (
              <p className="text-sm text-[#9cc9bb]">No complaints yet.</p>
            )}
            {categories.map(([name, total]) => (
              <div key={name} className="flex items-center gap-3">
                <p className="w-28 truncate text-sm text-[#eef6f3]">{name}</p>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#223a35]">
                  <div
                    className="h-2 rounded-full bg-[#70c4ae]"
                    style={{ width: `${(total / complaints.length) * 100}%` }}
                  />
                </div>
                <p className="w-6 text-right text-sm font-bold text-[#eef6f3]">
                  {total}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <h2 className="text-lg font-bold text-[#eef6f3]">
            Hostel health map
          </h2>
          <div className="mt-3 flex flex-col gap-1">
            {blocks.map((block) => (
              <div key={block.name} className="flex items-center gap-1">
                <p className="w-14 shrink-0 text-xs font-semibold text-[#bfd8d0]">
                  {block.name}
                </p>
                {block.rooms.map((room) => (
                  <div
                    key={room}
                    className={`flex flex-1 items-center justify-center rounded-md py-2 text-xs ${roomClass(block, room)}`}
                  >
                    {room}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#9cc9bb]">
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#1a3a31]" /> No open issues
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#4a3016]" /> 1 to 2 issues
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#e04b4b]" /> Repeat problem
              (3+)
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <h2 className="text-lg font-bold text-[#eef6f3]">Staff workload</h2>
          <div className="mt-3 flex flex-col gap-3">
            {staff.map((person) => (
              <div key={person.name} className="flex items-center gap-3">
                <p className="w-20 text-sm text-[#eef6f3]">{person.name}</p>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#223a35]">
                  <div
                    className="h-2 rounded-full bg-[#70c4ae]"
                    style={{ width: `${person.jobs * 50}%` }}
                  />
                </div>
                <p className="w-6 text-right text-sm font-bold text-[#eef6f3]">
                  {person.jobs}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#9cc9bb]">
            Assign new jobs to the least busy person.
          </p>
        </div>
      </div>
    </div>
  );
}