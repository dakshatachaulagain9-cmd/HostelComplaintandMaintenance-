import { useEffect, useState } from "react";
import Container from "../components/layout/Container";
import Alert from "../components/ui/Alert";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ComplaintCard from "../components/complaints/ComplaintCard";
import ComplaintForm from "../components/complaints/ComplaintForm";
import { useDebounce } from "../hooks/useDebounce";
import { useAuth } from "../hooks/useAuth";
import {
  createComplaint,
  deleteComplaint,
  getComplaints,
  updateComplaint,
} from "../api/complaint";

const filters = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "in_progress", label: "In progress" },
  { value: "resolved", label: "Resolved" },
];

export default function Complaints() {
  const { isAdmin } = useAuth();
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [editing, setEditing] = useState(null);
  const debouncedSearch = useDebounce(search);

  useEffect(() => {
    let ignore = false;
    getComplaints(debouncedSearch.trim())
      .then((data) => {
        if (ignore) return;
        setComplaints(data);
        setError("");
      })
      .catch((err) => {
        if (!ignore) setError(err.message);
      })
      .finally(() => {
        if (!ignore) setLoading(false);
      });
    return () => {
      ignore = true;
    };
  }, [debouncedSearch]);

  function openForm(complaint = {}) {
    setNotice("");
    setEditing(complaint);
  }

  async function handleCreate(data) {
    const created = await createComplaint(data);
    setComplaints([...complaints, created]);
    setStatus("all");
    setEditing(null);
    setNotice("Complaint submitted");
  }

  async function handleUpdate(data) {
    const updated = await updateComplaint(editing.complaint_id, data);
    setComplaints(
      complaints.map((c) =>
        c.complaint_id === updated.complaint_id ? updated : c,
      ),
    );
    setEditing(null);
    setNotice("Complaint updated");
  }

  async function handleDelete(complaint) {
    setNotice("");
    try {
      await deleteComplaint(complaint.complaint_id);
      setComplaints(
        complaints.filter((c) => c.complaint_id !== complaint.complaint_id),
      );
      setNotice("Complaint deleted");
    } catch (err) {
      setError(err.message);
    }
  }

  const isEditingExisting = editing && editing.complaint_id;
  const shown = complaints.filter((c) => status === "all" || c.status === status);

  return (
    <Container className="py-8 sm:py-12">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {isAdmin ? "Complaints" : "My Complaints"}
          </h1>
          <p className="mt-1 text-slate-600">
            {shown.length} {shown.length === 1 ? "complaint" : "complaints"}
          </p>
        </div>
        {!isAdmin && (
          <Button className="w-full sm:w-auto" onClick={() => openForm()}>
            New complaint
          </Button>
        )}
      </div>

      <div className="mt-6 flex flex-col gap-4">
        <Alert type="success">{notice}</Alert>
        <Alert>{error}</Alert>
        {editing && (
          <ComplaintForm
            key={editing.complaint_id ?? "new"}
            initial={isEditingExisting ? editing : null}
            title={isEditingExisting ? "Edit complaint" : "Submit a complaint"}
            submitLabel={isEditingExisting ? "Save changes" : "Submit complaint"}
            onSubmit={isEditingExisting ? handleUpdate : handleCreate}
            onCancel={() => setEditing(null)}
          />
        )}
        <Input
          id="search"
          type="search"
          label="Search by title"
          placeholder="Type a title"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="flex flex-wrap gap-2">
          {filters.map((item) => (
            <Button
              key={item.value}
              variant={status === item.value ? "primary" : "outline"}
              aria-pressed={status === item.value}
              onClick={() => setStatus(item.value)}
            >
              {item.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="mt-6">
        {loading && <p className="text-slate-600">Loading complaints...</p>}
        {!loading && shown.length === 0 && (
          <p className="text-slate-600">No complaints found.</p>
        )}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((complaint) => (
            <ComplaintCard
              key={complaint.complaint_id}
              complaint={complaint}
              canManage={isAdmin}
              onEdit={openForm}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </Container>
  );
}