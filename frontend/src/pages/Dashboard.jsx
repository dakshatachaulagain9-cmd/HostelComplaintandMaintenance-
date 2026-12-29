import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Container from "../components/layout/Container";
import StatusBadge from "../components/complaints/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { getComplaints } from "../api/complaint";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function Dashboard() {
  const { user } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (user.role === "admin") return;
    getComplaints()
      .then(setComplaints)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [user.role]);

  if (user.role === "admin") return <Navigate to="/admin" replace />;

  const name = user.name.charAt(0).toUpperCase() + user.name.slice(1);
  const resolved = complaints.filter((c) => c.status === "resolved").length;
  const known = !loading && !error;
  const stats = [
    { value: known ? complaints.length - resolved : "-", label: "Open complaints" },
    { value: known ? resolved : "-", label: "Resolved so far" },
    { value: known ? complaints.length : "-", label: "Total reported" },
  ];
  const recent = [...complaints]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            Welcome back, {name}
          </h1>
          <p className="mt-1 text-slate-700">Here are your hostel complaints.</p>
        </div>
        <Link
          to="/complaints"
          className="rounded-lg bg-[#4f7a3a] px-5 py-3 text-center font-semibold text-white hover:bg-[#3f632e]"
        >
          New complaint
        </Link>
      </div>

      <div className="mt-6 grid grid-cols-3 gap-3">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-slate-200 bg-white px-4 py-3"
          >
            <p className="text-2xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-700">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-xl border border-slate-200 bg-white p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Recent complaints</h2>
          <Link to="/complaints" className="font-semibold text-[#3f632e] underline">
            View all
          </Link>
        </div>
        <div className="mt-4 flex flex-col gap-3">
          {loading && <p className="text-slate-700">Loading complaints...</p>}
          {error && <p className="text-red-700">{error}</p>}
          {known && recent.length === 0 && (
            <p className="text-slate-700">You have not reported anything yet.</p>
          )}
          {recent.map((complaint) => (
            <div
              key={complaint.complaint_id}
              className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 px-4 py-3"
            >
              <div>
                <p className="font-medium text-slate-900">{complaint.title}</p>
                <p className="mt-1 text-sm text-slate-700">
                  {complaint.category}, reported {formatDate(complaint.created_at)}
                </p>
              </div>
              <StatusBadge status={complaint.status} />
            </div>
          ))}
        </div>
      </div>
    </Container>
  );
}