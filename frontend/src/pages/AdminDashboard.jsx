const stats = [
  { value: "5", label: "Open complaints" },
  { value: "1", label: "Overdue" },
  { value: "1.8 days", label: "Average fix time" },
  { value: "4.3 / 5", label: "Student rating" },
];

const blocks = [
  { name: "Block A", rooms: [201, 202, 203, 204, 205, 206], red: [204] },
  { name: "Block B", rooms: [101, 102, 103, 104, 105, 106], red: [] },
  { name: "Block C", rooms: [301, 302, 303, 304, 305, 306], amber: [305] },
];

const staff = [
  { name: "Ramesh", jobs: 2 },
  { name: "Sita", jobs: 1 },
  { name: "Bikash", jobs: 0 },
];

function roomClass(block, room) {
  if (block.red?.includes(room)) return "bg-[#e04b4b] font-bold text-white";
  if (block.amber?.includes(room))
    return "bg-[#4a3016] font-bold text-[#f59e2b]";
  return "bg-[#1a3a31] font-medium text-[#2fa876]";
}

export default function AdminDashboard() {
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="overflow-hidden rounded-xl border border-[#244039] bg-[#182b28]"
          >
            <div className="h-[3px] bg-[#f2936b]" />
            <div className="px-4 pb-3 pt-3">
              <p className="text-2xl font-bold text-[#eef6f3]">{stat.value}</p>
              <p className="mt-0.5 text-sm text-[#9cc9bb]">{stat.label}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <h2 className="text-lg font-bold text-[#eef6f3]">
            Hostel health map
          </h2>
          <div className="mt-3 flex flex-col gap-1">
            {blocks.map((block) => (
              <div key={block.name} className="flex items-center gap-1">
                <p className="w-14 shrink-0 text-xs font-semibold text-[#bfd8d0]">
                  {block.name}
                </p>
                {block.rooms.map((room) => (
                  <div
                    key={room}
                    className={`flex flex-1 items-center justify-center rounded-md py-2 text-xs ${roomClass(block, room)}`}
                  >
                    {room}
                  </div>
                ))}
              </div>
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#9cc9bb]">
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#1a3a31]" /> No open issues
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#4a3016]" /> 1 to 2 issues
            </span>
            <span className="flex items-center gap-1.5">
              <span className="size-3 rounded bg-[#e04b4b]" /> Repeat problem
              (3+)
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#244039] bg-[#182b28] p-4">
          <h2 className="text-lg font-bold text-[#eef6f3]">Staff workload</h2>
          <div className="mt-3 flex flex-col gap-3">
            {staff.map((person) => (
              <div key={person.name} className="flex items-center gap-3">
                <p className="w-20 text-sm text-[#eef6f3]">{person.name}</p>
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#223a35]">
                  <div
                    className="h-2 rounded-full bg-[#70c4ae]"
                    style={{ width: `${person.jobs * 50}%` }}
                  />
                </div>
                <p className="w-6 text-right text-sm font-bold text-[#eef6f3]">
                  {person.jobs}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-3 text-sm text-[#9cc9bb]">
            Assign new jobs to the least busy person.
          </p>
        </div>
      </div>
    </div>
  );
}