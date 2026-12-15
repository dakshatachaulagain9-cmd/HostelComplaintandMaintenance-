import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";

const links = [
  { label: "Admin dashboard", to: "/admin" },
  { label: "All complaints", to: "/admin/complaints" },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#101f1d] md:flex-row">
      <aside className="flex flex-col gap-6 bg-[#70c4ae] px-5 py-6 md:w-64 md:shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex size-12 items-center justify-center rounded-[14px] bg-white text-xl font-bold text-[#0f2a25]">
            R
          </div>
          <p className="text-2xl font-bold text-[#0f2a25]">Resolva</p>
        </div>
        <nav className="flex flex-col gap-1.5 rounded-[20px] bg-[#0f2a251f] p-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-[14px] px-4 py-3 text-lg ${
                  isActive
                    ? "bg-[#0f2a25] font-semibold text-white"
                    : "font-medium text-[#0f2a25]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
        <button
          type="button"
          onClick={handleLogout}
          className="mt-auto px-3 py-2 text-left text-lg font-medium text-[#0f2a25]"
        >
          Log out
        </button>
      </aside>
      <main className="flex-1 px-4 py-6 sm:px-8 sm:py-9">
        <Outlet />
      </main>
    </div>
  );
}