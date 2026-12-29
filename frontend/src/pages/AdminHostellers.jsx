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
      hosteller.role !== "admin" &&
      (hosteller.name.toLowerCase().includes(term) ||
        hosteller.email.toLowerCase().includes(term)),
  );

  return (
    <div className="flex flex-col gap-4 rounded-[28px] border border-[#e8d9ac] bg-[#fff9e8] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-[#12201d]">Hostellers</h1>
          <p className="mt-1 text-sm text-[#354a43]">{shown.length} shown</p>
        </div>
        <label className="flex flex-col gap-2 text-sm font-semibold text-[#12201d] sm:w-72">
          Search
          <input
            type="search"
            placeholder="Search by name or email"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-xl border border-[#8f8258] bg-[#ffffff] px-4 py-3 text-sm font-normal text-[#12201d] placeholder:text-[#647a73] focus:border-[#4f7a3a] focus:outline-none focus:ring-2 focus:ring-[#4f7a3a]"
          />
        </label>
      </div>

      {notice && (
        <p className="rounded-xl bg-[#ddf3e4] px-4 py-3 text-sm text-[#1f6b3a]">
          {notice}
        </p>
      )}
      {error && (
        <p className="rounded-xl bg-[#fde8e4] px-4 py-3 text-sm text-[#b42318]">
          {error}
        </p>
      )}

      {loading && <p className="text-[#354a43]">Loading hostellers...</p>}
      {!loading && shown.length === 0 && (
        <p className="text-[#354a43]">No hostellers found.</p>
      )}

      <div className="flex flex-col gap-3">
        {shown.map((hosteller) => (
          <div
            key={hosteller.hosteller_id}
            className="flex flex-col gap-3 rounded-xl border border-[#e8d9ac] px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar user={hosteller} size="sm" />
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold capitalize text-[#12201d]">
                  {hosteller.name}
                </p>
                <p className="truncate text-xs text-[#354a43]">
                  {hosteller.email}
                </p>
                {hosteller.block && (
                  <p className="text-xs text-[#354a43]">
                    Block {hosteller.block}
                    {hosteller.room_number && `, Room ${hosteller.room_number}`}
                  </p>
                )}
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              {confirmingId === hosteller.hosteller_id ? (
                <>
                  <p className="text-xs text-[#b42318]">
                    Delete {hosteller.name} ({hosteller.email})? Their complaints
                    and photos will be deleted too.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleDelete(hosteller)}
                    className="rounded-lg bg-[#b42318] px-3 py-2 text-xs font-bold text-white"
                  >
                    Yes, delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmingId(null)}
                    className="rounded-lg border border-[#8f8258] px-3 py-2 text-xs font-semibold text-[#12201d]"
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmingId(hosteller.hosteller_id)}
                  className="rounded-lg border border-[#b42318] px-3 py-2 text-xs font-semibold text-[#b42318] hover:bg-[#fde8e4]"
                >
                  Delete
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}