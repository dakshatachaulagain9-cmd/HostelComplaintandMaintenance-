import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import Container from "./Container";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../hooks/useAuth";
import logo from "../../assets/logo.png";

const publicLinks = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/#contact" },
];

const pillBase = "flex items-center gap-2 rounded-xl px-4 py-2 text-sm";

function pillClass({ isActive }) {
  return `${pillBase} ${
    isActive
      ? "bg-[#1f3318] font-semibold text-[#fff8e7]"
      : "font-medium text-[#1f3318]"
  }`;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const home = user?.role === "admin" ? "/admin" : "/dashboard";

  function closeMenu() {
    setOpen(false);
  }

  async function handleLogout() {
    await logout();
    closeMenu();
    navigate("/");
  }

  const accountLinks = user && (
    <>
      <NavLink to={home} end className={pillClass} onClick={closeMenu}>
        Dashboard
      </NavLink>
      <NavLink to="/complaints" className={pillClass} onClick={closeMenu}>
        {user.role === "admin" ? "Complaints" : "My Complaints"}
      </NavLink>
      <NavLink to="/profile" className={pillClass} onClick={closeMenu}>
        <Avatar user={user} size="sm" />
        Profile
      </NavLink>
      {user.role !== "admin" && (
        <a
          href="/#contact"
          onClick={closeMenu}
          className={`${pillBase} font-medium text-[#1f3318]`}
        >
          Contact
        </a>
      )}
      <button
        type="button"
        onClick={handleLogout}
        className={`${pillBase} font-medium text-[#1f3318]`}
      >
        Log out
      </button>
    </>
  );

  const guestLinks = (
    <>
      <NavLink to="/login" className={pillClass} onClick={closeMenu}>
        Log in
      </NavLink>
      <NavLink to="/register" className={pillClass} onClick={closeMenu}>
        Sign up
      </NavLink>
    </>
  );

  return (
    <header className="sticky top-0 z-20 bg-[#a8c686]">
      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          to={user ? home : "/"}
          className="flex items-center gap-3 text-xl font-bold text-[#1f3318]"
        >
          <img src={logo} alt="Resolva logo" className="size-10 rounded-xl" />
          Resolva
        </Link>

        {!user && (
          <nav className="hidden items-center gap-6 md:flex">
            {publicLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#1f3318] hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>
        )}

        <div className="hidden items-center gap-1 rounded-2xl bg-[#1f33181f] p-1 md:flex">
          {user ? accountLinks : guestLinks}
        </div>

        <button
          type="button"
          className="min-h-11 rounded-xl px-4 font-semibold text-[#1f3318] md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-[#1f331833] md:hidden">
          <Container className="flex flex-col gap-1 py-3">
            {!user &&
              publicLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-xl px-4 py-3 text-sm font-medium text-[#1f3318]"
                >
                  {link.label}
                </a>
              ))}
            {user ? accountLinks : guestLinks}
          </Container>
        </div>
      )}
    </header>
  );
}