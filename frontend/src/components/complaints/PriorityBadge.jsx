const styles = {
  low: "bg-[#eef0ec] text-[#52665f]",
  medium: "bg-[#fff1c9] text-[#7a5a0c]",
  urgent: "bg-[#fde8e4] text-[#b42318]",
};

const labels = {
  low: "Low",
  medium: "Medium",
  urgent: "Urgent",
};

export default function PriorityBadge({ priority = "medium" }) {
  return (
    <span
      className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${styles[priority] || styles.medium}`}
    >
      {labels[priority] || "Medium"}
    </span>
  );
}