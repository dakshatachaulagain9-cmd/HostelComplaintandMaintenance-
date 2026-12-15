import { Link, Navigate } from "react-router-dom";
import Container from "../components/layout/Container";
import StatusBadge from "../components/complaints/StatusBadge";
import { useAuth } from "../hooks/useAuth";

const stats = [
  { value: "1", label: "Open complaints" },
  { value: "6", label: "Resolved so far" },
  { value: "1.5 days", label: "Average wait" },
];

const complaints = [
  { id: 1, title: "Tap leaking", room: "Room 204", status: "in_progress" },
  { id: 2, title: "Broken window latch", room: "Room 204", status: "resolved" },
];

export default function Dashboard() {
  const { user } = useAuth();

  if (user.role === "admin") return <Navigate to="/admin" replace />;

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
            {complaints.map((complaint) => (
              <div
                key={complaint.id}
                className="flex items-center justify-between rounded-[10px] border border-[#26433b] bg-[#101e1c] px-4 py-3"
              >
                <div>
                  <p className="font-medium text-[#e6f4ee]">
                    {complaint.title}
                  </p>
                  <p className="mt-1 text-[13px] text-[#9fc4b6]">
                    {complaint.room}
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