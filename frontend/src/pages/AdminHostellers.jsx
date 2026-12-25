import { useEffect, useState } from "react";
import Avatar from "../components/ui/Avatar";
import { getHostellers, deleteHosteller } from "../api/hostellers";

export default function AdminHostellers() {
  const [hostellers, setHostellers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [search, setSearch] = useState("");
  const [confirmingId, setConfirmingId] = useState(null);

  useEffect(() => {
    getHostellers()
      .then((data) => setHostellers(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(hosteller) {
    setError("");
    setNotice("");
    try {
      await deleteHosteller(hosteller.hosteller_id);
      setHostellers(
        hostellers.filter((h) => h.hosteller_id !== hosteller.hosteller_id),
      );
      setNotice(`${hosteller.name} was deleted`);
    } catch (err) {
      setError(err.message);
    } finally {
      setConfirmingId(null);
    }
  }

  const term = search.trim().toLowerCase();
  const shown = hostellers.filter(
    (hosteller) =>
      hosteller.name.toLowerCase().includes(term) ||
      hosteller.email.toLowerCase().includes(term),
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[#eef6f3]">Hostellers</h1>
          <p className="mt-1 text-sm text-[#9cc9bb]">{shown.length} shown</p>
        </div>
        <input
          type="search"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-xl border border-[#244039] bg-[#0d1a18] px-4 py-3 text-sm text-[#eef6f3] placeholder:text-[#6f8f85] focus:border-[#70c4ae] focus:outline-none sm:w-72"
        />
      </div>

      {notice && (
        <p className="rounded-xl bg-[#1a3a31] px-4 py-3 text-sm text-[#2fa876]">
          {notice}
        </p>
      )}
      {error && (
        <p className="rounded-xl bg-[#3a2a2a] px-4 py-3 text-sm text-[#f2a883]">
          {error}
        </p>
      )}

      {loading && <p className="text-[#9cc9bb]">Loading hostellers...</p>}
      {!loading && shown.length === 0 && (
        <p className="text-[#9cc9bb]">No hostellers found.</p>
      )}

      <div className="flex flex-col gap-3">
        {shown.map((hosteller) => (
          <div
            key={hosteller.hosteller_id}
            className="flex flex-col gap-3 rounded-xl border border-[#244039] bg-[#182b28] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar user={hosteller} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-[#eef6f3]">
                  {hosteller.name}
                </p>
                <p className="truncate text-xs text-[#9cc9bb]">
                  {hosteller.email}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="rounded-full bg-[#223a35] px-3 py-1 text-xs font-semibold capitalize text-[#bfd8d0]">
                {hosteller.role}
              </span>
              {hosteller.block && (
                <span className="text-xs text-[#9cc9bb]">
                  Block {hosteller.block}
                </span>
              )}
              {hosteller.role !== "admin" &&
                (confirmingId === hosteller.hosteller_id ? (
                  <>
                    <button
                      type="button"
                      onClick={() => handleDelete(hosteller)}
                      className="rounded-lg bg-[#e04b4b] px-3 py-2 text-xs font-bold text-white"
                    >
                      Yes, delete
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmingId(null)}
                      className="rounded-lg border border-[#244039] px-3 py-2 text-xs font-semibold text-[#eef6f3]"
                    >
                      Cancel
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmingId(hosteller.hosteller_id)}
                    className="rounded-lg border border-[#244039] px-3 py-2 text-xs font-semibold text-[#f2a883]"
                  >
                    Delete
                  </button>
                ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}