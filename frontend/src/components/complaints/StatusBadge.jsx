const styles = {
  pending: "bg-[#214237] text-[#9fc4b6]",
  in_progress: "bg-[#4a3418] text-[#f2a24b]",
  resolved: "bg-[#1b4a36] text-[#4fc585]",
};

const labels = {
  pending: "Pending",
  in_progress: "In progress",
  resolved: "Resolved",
};

export default function StatusBadge({ status }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-xs font-semibold ${
        styles[status] || styles.pending
      }`}
    >
      {labels[status] || status}
    </span>
  );
}