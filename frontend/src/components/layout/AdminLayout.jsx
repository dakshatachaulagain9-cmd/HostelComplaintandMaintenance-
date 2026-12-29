import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

const links = [
  { label: "Admin dashboard", to: "/admin" },
  { label: "All complaints", to: "/admin/complaints" },
  { label: "Hostellers", to: "/admin/hostellers" },
];

export default function AdminLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#fcf1d0] md:flex-row">
      <aside className="flex flex-col gap-5 bg-[#a8c686] px-4 py-5 md:sticky md:top-0 md:h-screen md:w-52 md:shrink-0">
        <div className="flex items-center gap-3">
          <img src={logo} alt="Resolva logo" className="size-10 rounded-xl" />
          <p className="text-xl font-bold text-[#1f3318]">Resolva</p>
        </div>
        <nav className="flex flex-col gap-1 rounded-2xl bg-[#1f33181f] p-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-base ${
                  isActive
                    ? "bg-[#1f3318] font-semibold text-[#fff8e7]"
                    : "font-medium text-[#1f3318]"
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
          className="mt-auto px-3 py-2 text-left text-base font-medium text-[#1f3318]"
        >
          Log out
        </button>
      </aside>
      <main className="flex-1 px-4 py-5 sm:px-6 sm:py-6">
        <Outlet />
      </main>
    </div>
  );
}