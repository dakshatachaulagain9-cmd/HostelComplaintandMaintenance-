const styles = {
  pending: "bg-[#ffebdd] text-[#9a4a12]",
  in_progress: "bg-[#e1eeff] text-[#1d4f91]",
  resolved: "bg-[#ddf3e4] text-[#1f6b3a]",
};

const labels = {
  pending: "Pending",
  in_progress: "In progress",
  resolved: "Resolved",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[status] || styles.pending}`}
    >
      {labels[status] || status}
    </span>
  );
}