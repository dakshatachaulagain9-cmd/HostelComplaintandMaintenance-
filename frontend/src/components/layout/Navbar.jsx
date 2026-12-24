import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";
import Avatar from "../ui/Avatar";
import { useAuth } from "../../hooks/useAuth";

const links = [
  { label: "Features", href: "/#features" },
  { label: "How it works", href: "/#how" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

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
      <Link to="/profile" onClick={closeMenu} className="flex items-center gap-2">
        <Avatar user={user} size="sm" />
        <span className="text-sm text-slate-600">{user.name}</span>
      </Link>
      <Button as={Link} to="/dashboard" variant="ghost" onClick={closeMenu}>
        Dashboard
      </Button>
      <Button as={Link} to="/complaints" variant="ghost" onClick={closeMenu}>
        {user.role === "admin" ? "Complaints" : "My Complaints"}
      </Button>
      {user.role === "admin" && (
        <Button as={Link} to="/admin" variant="ghost" onClick={closeMenu}>
          Admin
        </Button>
      )}
      <Button variant="outline" onClick={handleLogout}>
        Log out
      </Button>
    </>
  );

  const guestLinks = (
    <>
      <Button as={Link} to="/login" variant="ghost" onClick={closeMenu}>
        Log in
      </Button>
      <Button as={Link} to="/register" onClick={closeMenu}>
        Get started
      </Button>
    </>
  );

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold text-brand-700">
          Resolva
        </Link>
        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-slate-600 hover:text-brand-700">
              {link.label}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          {user ? accountLinks : guestLinks}
        </div>
        <button
          type="button"
          className="min-h-11 rounded-lg px-4 font-semibold text-slate-700 hover:bg-slate-100 md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
        >
          {open ? "Close" : "Menu"}
        </button>
      </Container>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <Container className="flex flex-col gap-2 py-3">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-3 text-slate-700 hover:bg-slate-100"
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