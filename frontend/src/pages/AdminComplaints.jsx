import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import { getComplaints, updateComplaintStatus } from "../api/complaint";
const STATUSES = ["pending", "in_progress", "resolved"];
export default function AdminComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  useEffect(() => {
    getComplaints()
      .then((data) => {
        setComplaints(data);
        setError("");
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  async function handleStatus(complaint, status) {
    setNotice("");
    try {
      const updated = await updateComplaintStatus(
        complaint.complaint_id,
        status,
      );
      setComplaints(
        complaints.map((c) =>
          c.complaint_id === updated.complaint_id
            ? { ...c, status: updated.status }
            : c,
        ),
      );
      setNotice("Status updated");
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        All complaints
      </h1>
      <p className="mt-1 text-slate-600">{complaints.length} shown</p>
      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
      </div>
      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading complaints...</p>}
        {!loading && complaints.length === 0 && (
          <p className="text-slate-600">No complaints found.</p>
        )}
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-700">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Hosteller</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((complaint) => (
                <tr
                  key={complaint.complaint_id}
                  className="border-t border-slate-200"
                >
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {complaint.title}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {complaint.category}
                  </td>
                  <td className="px-4 py-3 text-slate-600">
                    {complaint.hosteller_name}
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={complaint.status}
                      onChange={(e) => handleStatus(complaint, e.target.value)}
                      className="rounded-lg border border-slate-300 px-2 py-1"
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {s.replace("_", " ")}
                        </option>
                      ))}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Container>
  );
}
