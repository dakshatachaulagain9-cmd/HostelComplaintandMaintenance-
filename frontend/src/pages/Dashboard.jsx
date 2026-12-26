import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import Container from "../components/layout/Container";
import StatusBadge from "../components/complaints/StatusBadge";
import { useAuth } from "../hooks/useAuth";
import { getComplaints } from "../api/complaint";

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
    <div className="min-h-screen bg-[#0f1c1a]">
      <Container className="py-8 sm:py-10">
        <h1 className="text-2xl font-bold text-[#e6f4ee]">
          Welcome back, {user.name}
        </h1>
        <p className="mt-1 text-sm text-[#9fc4b6]">
          Role: {user.role} · Account created{" "}
          {new Date(user.created_at).toLocaleString()}
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="overflow-hidden rounded-xl border border-[#26433b] bg-[#162825]"
            >
              <div className="h-[3px] bg-[#f2a883]" />
              <div className="px-4 pb-4 pt-3">
                <p className="text-3xl font-bold text-[#e6f4ee]">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm text-[#9fc4b6]">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-[17px] border border-[#26433b] bg-[#162825] p-5">
          <h2 className="text-xl font-bold text-[#e6f4ee]">My complaints</h2>
          <div className="mt-4 flex flex-col gap-3">
            {loading && <p className="text-[#9fc4b6]">Loading complaints...</p>}
            {error && <p className="text-[#f2a883]">{error}</p>}
            {known && recent.length === 0 && (
              <p className="text-[#9fc4b6]">You have not reported anything yet.</p>
            )}
            {recent.map((complaint) => (
              <div
                key={complaint.complaint_id}
                className="flex items-center justify-between rounded-[10px] border border-[#26433b] bg-[#101e1c] px-4 py-3"
              >
                <div>
                  <p className="font-medium text-[#e6f4ee]">
                    {complaint.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#9fc4b6]">
                    {complaint.category}
                  </p>
                </div>
                <StatusBadge status={complaint.status} />
              </div>
            ))}
          </div>
          <Link
            to="/complaints"
            className="mt-5 inline-block rounded-[9px] bg-[#6fc4af] px-5 py-3 text-sm font-medium text-[#0f2e26]"
          >
            Report a new problem
          </Link>
        </div>
      </Container>
    </div>
  );
}