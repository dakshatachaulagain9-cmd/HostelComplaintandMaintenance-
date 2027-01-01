import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { validateLogin } from "../utils/validators";
import logo from "../assets/logo.png";

function Field({ id, label, error, type, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#12201d]">
        {label}
      </label>
      <div className="relative mt-2">
        <input
          id={id}
          name={id}
          type={isPassword && show ? "text" : type}
          {...props}
          className={`w-full rounded-lg border border-[#8f8258] bg-white px-4 py-3 text-base text-[#12201d] placeholder:text-[#647a73] focus:border-[#4f7a3a] focus:outline-none focus:ring-2 focus:ring-[#4f7a3a] ${isPassword ? "pr-12" : ""}`}
        />
        {isPassword && (
          <button
            type="button"
            onClick={() => setShow(!show)}
            aria-label={show ? "Hide password" : "Show password"}
            className="absolute inset-y-0 right-0 px-4 text-[#3f632e]"
          >
            <svg
              viewBox="0 0 24 24"
              className="size-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
              {show && <path d="M4 4l16 16" />}
            </svg>
          </button>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-[#b42318]">{error}</p>}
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
    <div className="px-4 py-10 sm:py-14 lg:py-20">
      <div className="mx-auto grid w-full max-w-5xl overflow-hidden rounded-2xl border border-[#e8d9ac] md:grid-cols-2">
        <div className="flex flex-col justify-center bg-[#f8e8b8] px-6 py-8 sm:px-10 sm:py-12">
          <img src={logo} alt="Resolva logo" className="size-16 rounded-2xl sm:size-20" />
          <h1 className="mt-6 text-2xl font-bold text-[#12201d] sm:text-3xl">
            Every hostel problem, solved.
          </h1>
          <ul className="mt-4 flex list-disc flex-col gap-2 pl-5 text-base text-[#354a43]">
            <li>Report a problem in one minute</li>
            <li>Track every repair step</li>
            <li>Rate the fix when it is done</li>
          </ul>
        </div>

        <div className="bg-white px-6 py-8 sm:px-10 sm:py-12">
          <h2 className="text-xl font-bold text-[#12201d]">Log in to Resolva</h2>
          <form onSubmit={handleSubmit} noValidate className="mt-5 flex flex-col gap-4">
            {location.state?.registered && (
              <p className="rounded-lg bg-[#ddf3e4] px-4 py-3 text-sm text-[#1f6b3a]">
                Account created. You can log in now.
              </p>
            )}
            {serverError && (
              <p className="rounded-lg bg-[#fde8e4] px-4 py-3 text-sm text-[#b42318]">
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
            <p className="text-sm text-[#354a43]">
              Forgot your password? Contact the hostel office.
            </p>
            <button
              type="submit"
              disabled={submitting}
              className="w-full rounded-lg bg-[#4f7a3a] px-4 py-3 text-base font-bold text-white hover:bg-[#3f632e] disabled:opacity-60"
            >
              {submitting ? "Logging in..." : "Log in"}
            </button>
          </form>
          <p className="mt-4 text-base text-[#354a43]">
            New here?{" "}
            <Link to="/register" className="font-semibold text-[#3f632e] underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}