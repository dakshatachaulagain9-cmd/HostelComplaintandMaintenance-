import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";
import logo from "../assets/logo.png";

function Field({ id, label, error, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-[#eef6f3]">
        {label}
      </label>
      <input
        id={id}
        name={id}
        {...props}
        className="mt-2 w-full rounded-xl border border-[#244039] bg-[#0d1a18] px-4 py-3 text-sm text-[#eef6f3] placeholder:text-[#6f8f85] focus:border-[#70c4ae] focus:outline-none"
      />
      {error && <p className="mt-1 text-xs text-[#f2a883]">{error}</p>}
    </div>
  );
}

export default function Login() {
  const { login } = useAuth();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateLogin(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await login({ email: form.email.trim(), password: form.password });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-[#101f1d] px-4 py-10 sm:py-14 lg:py-20">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#244039] md:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#1a3a2f] px-6 py-8 sm:px-10 sm:py-12">
          <img
            src={logo}
            alt="Resolva logo"
            className="size-16 rounded-2xl sm:size-20"
          />
          <h1 className="mt-6 text-2xl font-bold text-[#eef6f3] sm:text-3xl">
            Every hostel problem, solved.
          </h1>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-sm text-[#9cc9bb]">
            <li>Report a problem in one minute</li>
            <li>Track every repair step</li>
            <li>Rate the fix when it is done</li>
          </ul>
        </div>

        <div className="bg-[#162825] px-6 py-8 sm:px-10 sm:py-12">
          <h2 className="text-lg font-bold text-[#eef6f3]">Log in to Resolva</h2>
          <form
            onSubmit={handleSubmit}
            noValidate
            className="mt-5 flex flex-col gap-4"
          >
            {location.state?.registered && (
              <p className="rounded-xl bg-[#1a3a31] px-4 py-3 text-sm text-[#2fa876]">
                Account created. You can log in now.
              </p>
            )}
            {serverError && (
              <p className="rounded-xl bg-[#3a2a2a] px-4 py-3 text-sm text-[#f2a883]">
                {serverError}
              </p>
            )}
            <Field
              id="email"
              type="email"
              label="Email"
              placeholder="you@example.com"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              error={errors.email}
            />
            <Field
              id="password"
              type="password"
              label="Password"
              placeholder="Enter your password"
              autoComplete="current-password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
            <button
              type="submit"
              disabled={submitting}
              className="mt-4 w-full rounded-xl bg-[#70c4ae] px-4 py-3 text-sm font-bold text-[#0f2a25] disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log in"}
            </button>
          </form>
          <p className="mt-4 text-xs text-[#9cc9bb]">
            New here?{" "}
            <Link to="/register" className="font-semibold text-[#70c4ae] underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}