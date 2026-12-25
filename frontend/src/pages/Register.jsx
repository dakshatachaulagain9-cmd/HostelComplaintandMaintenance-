import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { validateRegister } from "../utils/validators";

const blocks = ["A", "B", "C"];

const inputClass =
  "mt-2 w-full rounded-xl border border-[#244039] bg-[#0d1a18] px-4 py-3 text-sm text-[#eef6f3] placeholder:text-[#6f8f85] focus:border-[#70c4ae] focus:outline-none";

function Field({ id, label, error, children, ...props }) {
  return (
    <div>
      <label htmlFor={id} className="text-xs font-semibold text-[#eef6f3]">
        {label}
      </label>
      {children || (
        <input id={id} name={id} {...props} className={inputClass} />
      )}
      {error && <p className="mt-1 text-xs text-[#f2a883]">{error}</p>}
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
    <div className="bg-[#101f1d] px-4 py-10 sm:py-14 lg:py-20">
      <div className="mx-auto w-full max-w-md rounded-2xl border border-[#244039] bg-[#162825] px-6 py-8 sm:px-8">
        <h1 className="text-lg font-bold text-[#eef6f3]">Create your account</h1>
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-5 flex flex-col gap-4"
        >
          {serverError && (
            <p className="rounded-xl bg-[#3a2a2a] px-4 py-3 text-sm text-[#f2a883]">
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
            <label className="flex items-start gap-3 text-sm text-[#9cc9bb]">
              <input
                id="terms"
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-1 size-4 shrink-0 accent-[#70c4ae]"
              />
              <span>
                I have read and agree to the{" "}
                <Link
                  to="/terms"
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold text-[#70c4ae] underline"
                >
                  Terms and Conditions
                </Link>
                .
              </span>
            </label>
            {errors.terms && (
              <p className="mt-1 text-xs text-[#f2a883]">{errors.terms}</p>
            )}
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="mt-2 w-full rounded-xl bg-[#70c4ae] px-4 py-3 text-sm font-bold text-[#0f2a25] disabled:opacity-60"
          >
            {submitting ? "Creating account..." : "Create account"}
          </button>
        </form>
        <p className="mt-4 text-xs text-[#9cc9bb]">
          Already registered?{" "}
          <Link to="/login" className="font-semibold text-[#70c4ae] underline">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}