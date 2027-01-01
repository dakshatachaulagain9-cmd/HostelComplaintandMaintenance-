import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

const blocks = ["A", "B", "C"];

const inputClass =
  "mt-2 w-full rounded-lg border border-[#8f8258] bg-[#ffffff] px-4 py-3 text-sm text-[#12201d] placeholder:text-[#647a73] focus:border-[#4f7a3a] focus:outline-none focus:ring-2 focus:ring-[#4f7a3a]";

function Field({ id, label, error, children, type, ...props }) {
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold text-[#12201d]">
        {label}
      </label>
      {children || (
        <div className="relative">
          <input
            id={id}
            name={id}
            type={isPassword && show ? "text" : type}
            {...props}
            className={`${inputClass} ${isPassword ? "pr-12" : ""}`}
          />
          {isPassword && (
            <button
              type="button"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              className="absolute bottom-0 right-0 top-2 px-4 text-[#3f632e]"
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
      )}
      {error && <p className="mt-1 text-sm text-[#b42318]">{error}</p>}
    </div>
  );
}

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    block: "",
    room_number: "",
    password: "",
    confirmPassword: "",
  });
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateRegister(form);
    if (!blocks.includes(form.block)) {
      nextErrors.block = "Please choose your block";
    }
    if (!/^[A-Za-z0-9-]{1,6}$/.test(form.room_number.trim())) {
      nextErrors.room_number = "Enter your room number, for example 204";
    }
    if (!acceptedTerms) {
      nextErrors.terms = "You must agree to the Terms and Conditions";
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSubmitting(true);
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        block: form.block,
        room_number: form.room_number.trim(),
        password: form.password,
      });
      navigate("/login", { state: { registered: true } });
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="px-4 py-10 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-[#e8d9ac] bg-[#fff9e8] px-6 py-8 sm:px-8">
        <h1 className="text-xl font-bold text-[#12201d]">Create your account</h1>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-5 flex flex-col gap-4"
        >
          {serverError && (
            <p className="rounded-lg bg-[#fde8e4] px-4 py-3 text-sm text-[#b42318]">
              {serverError}
            </p>
          )}
          <Field
            id="name"
            label="Full name"
            placeholder="Your full name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            error={errors.name}
          />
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
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="block" label="Block" error={errors.block}>
              <select
                id="block"
                name="block"
                value={form.block}
                onChange={handleChange}
                className={inputClass}
              >
                <option value="">Choose your block</option>
                {blocks.map((block) => (
                  <option key={block} value={block}>
                    Block {block}
                  </option>
                ))}
              </select>
            </Field>
            <Field
              id="room_number"
              label="Room number"
              placeholder="204"
              value={form.room_number}
              onChange={handleChange}
              error={errors.room_number}
            />
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field
              id="password"
              type="password"
              label="Password"
              autoComplete="new-password"
              value={form.password}
              onChange={handleChange}
              error={errors.password}
            />
            <Field
              id="confirmPassword"
              type="password"
              label="Confirm password"
              autoComplete="new-password"
              value={form.confirmPassword}
              onChange={handleChange}
              error={errors.confirmPassword}
            />
          </div>
          <div>
            <label className="flex items-start gap-3 text-sm text-[#354a43]">
              <input
                id="terms"
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-[#4f7a3a]"
              />
              <span>
                I have read and agree to the{" "}
                <Link
                  to="/terms"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#3f632e] underline"
                >
                  Terms and Conditions
                </Link>
                .
              </span>
            </label>
            {errors.terms && (
              <p className="mt-1 text-sm text-[#b42318]">{errors.terms}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-lg bg-[#4f7a3a] px-4 py-3 text-sm font-bold text-white hover:bg-[#3f632e] disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="mt-4 text-sm text-[#52665f]">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-[#3f632e] underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}