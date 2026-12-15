const styles = {
  High: "bg-[#4a1f27] text-[#f0636f]",
  Medium: "bg-[#4a3016] text-[#f59e2b]",
  Low: "bg-[#1c3a2c] text-[#3fbf7f]",
};

export default function PriorityBadge({ level, children }) {
  return (
    <span
      className={`rounded-full px-3 py-1 text-sm font-semibold ${styles[level]}`}
    >
      {children || level}
    </span>
  );
}