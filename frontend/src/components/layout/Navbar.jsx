import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/button";

const links = [
    { label: "Home", to: "/" },
    { label: "Features", to: "/features" },
    { label: "Contact", to: "/contact" },
    { label: "Terms and Conditions", to: "/terms" },
];
export default function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <header
            className="sticky top-0 z-20 border-b border-slate-200 bg-white/90
backdrop-blur"
        >
            <Container className="flex h-16 items-center justify-between">
                <Link to="/" className="text-xl font-bold text-brand-700">
                    Resolva
                </Link>
                <nav className="hidden items-center gap-6 md:flex">
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="text-slate-600 hover:text-brand-700"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>
                <div className="hidden items-center gap-3 md:flex">
                    <Button as={Link} to="/login" variant="ghost">
                        Log in
                    </Button>
                    <Button as={Link} to="/register">
                        Get started
                    </Button>
                </div>
                <button
                    type="button"
                    className="min-h-11 rounded-lg px-4 font-semibold text-slate-700
hover:bg-slate-100 md:hidden"
                    onClick={() => setOpen(!open)}
                    aria-expanded={open}
                >
                    {open ? "Close" : "Menu"}
                </button>
            </Container>
            {open && (
                <div className="border-t border-slate-200 bg-white md:hidden">
                    <Container className="flex flex-col gap-1 py-3">
                        {links.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                onClick={() => setOpen(false)}
                                className="rounded-lg px-3 py-3 text-base text-slate-700
hover:bg-slate-100"
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div className="mt-2 flex flex-col gap-2">
                            <Button
                                as={Link}
                                to="/login"
                                variant="outline"
                                onClick={() => setOpen(false)}
                            >
                                Log in
                            </Button>
                            <Button
                                as={Link}
                                to="/register"
                                onClick={() => setOpen(false)}
                            >
                                Get started
                            </Button>
                        </div>
                    </Container>
                </div>
            )}
        </header>
    );
}