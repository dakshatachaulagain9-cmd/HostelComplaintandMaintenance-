import { useState } from "react";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import Alert from "../components/ui/Alert";
import AvatarUploader from "../components/profile/AvatarUploader";
import { api } from "../api/client";
import { useAuth } from "../hooks/useAuth.js";

const BLOCKS = ["A", "B", "C"];

function capitalise(text = "") {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function formFrom(user) {
  return {
    name: user.name ?? "",
    phone: user.phone ?? "",
    block: user.block ?? "",
    room_number: user.room_number ?? "",
  };
}

export default function Profile() {
  const { user, isAdmin, updateUser } = useAuth();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(formFrom(user));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [notice, setNotice] = useState("");
  const [saving, setSaving] = useState(false);

  const missingRoom = !isAdmin && (!user.block || !user.room_number);

  const details = [
    ["Name", capitalise(user.name)],
    ["Email", user.email],
    ["Phone", user.phone || "Not added"],
    ["Block", user.block ? `Block ${user.block}` : "Not added"],
    ["Room number", user.room_number || "Not added"],
    ["Role", capitalise(user.role)],
    [
      "Member since",
      new Date(user.created_at).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    ],
  ];

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function validate() {
    const next = {};
    const name = form.name.trim();
    const phone = form.phone.trim();
    const room = form.room_number.trim();
    if (name.length < 2 || name.length > 50) {
      next.name = "Name must be 2 to 50 characters";
    }
    if (phone && !/^\d{10}$/.test(phone)) {
      next.phone = "Phone number must be 10 digits";
    }
    if (!form.block && !isAdmin) {
      next.block = "Please choose your block";
    }
    if (room && !/^[A-Za-z0-9-]{1,6}$/.test(room)) {
      next.room_number = "Use up to 6 letters or digits";
    }
    return next;
  }

  async function handleSave(e) {
    e.preventDefault();
    setServerError("");
    setNotice("");
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    setSaving(true);
    try {
      const data = await api("/profile", {
        method: "PUT",
        body: {
          name: capitalise(form.name.trim()),
          phone: form.phone.trim(),
          block: form.block,
          room_number: form.room_number.trim(),
        },
      });
      updateUser(data.user);
      setForm(formFrom(data.user));
      setEditing(false);
      setNotice("Details updated");
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSaving(false);
    }
  }

  function handleCancel() {
    setForm(formFrom(user));
    setErrors({});
    setServerError("");
    setEditing(false);
  }

  return (
    <Container className="py-8 sm:py-12">
      <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
        Your profile
      </h1>
      {missingRoom && (
        <p className="mt-4 rounded-xl border border-amber-300 bg-amber-100 px-4 py-3 text-sm text-amber-900">
          Add your block and room number, so staff know where to go.
        </p>
      )}
      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-semibold text-slate-900">
            Profile picture
          </h2>
          <p className="mt-1 text-sm text-slate-700">
            JPG, PNG or WebP, up to 2 MB.
          </p>
          <div className="mt-4">
            <AvatarUploader />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Details</h2>
            {!editing && (
              <Button
                variant="outline"
                onClick={() => {
                  setNotice("");
                  setEditing(true);
                }}
              >
                Edit
              </Button>
            )}
          </div>
          <div className="mt-4">
            <Alert type="success">{notice}</Alert>
          </div>
          {editing ? (
            <form
              onSubmit={handleSave}
              noValidate
              className="mt-4 flex flex-col gap-4"
            >
              <Alert>{serverError}</Alert>
              <Input
                id="profile-name"
                name="name"
                label="Name"
                value={form.name}
                onChange={handleChange}
                error={errors.name}
              />
              <Input
                id="profile-phone"
                name="phone"
                label="Phone (optional)"
                placeholder="10 digits"
                value={form.phone}
                onChange={handleChange}
                error={errors.phone}
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="profile-block"
                    className="text-sm font-medium text-slate-900"
                  >
                    Block{isAdmin ? " (optional)" : ""}
                  </label>
                  <select
                    id="profile-block"
                    name="block"
                    value={form.block}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-slate-900"
                  >
                    <option value="">Choose your block</option>
                    {BLOCKS.map((block) => (
                      <option key={block} value={block}>
                        Block {block}
                      </option>
                    ))}
                  </select>
                  {errors.block && (
                    <p className="mt-1 text-sm text-red-700">{errors.block}</p>
                  )}
                </div>
                <Input
                  id="profile-room"
                  name="room_number"
                  label="Room number (optional)"
                  placeholder="204"
                  value={form.room_number}
                  onChange={handleChange}
                  error={errors.room_number}
                />
              </div>
              <p className="text-xs text-slate-700">
                Your email is your login, so it cannot be changed here.
              </p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button type="submit" disabled={saving}>
                  {saving ? "Saving..." : "Save changes"}
                </Button>
                <Button type="button" variant="outline" onClick={handleCancel}>
                  Cancel
                </Button>
              </div>
            </form>
          ) : (
            <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
              {details.map(([label, value]) => (
                <div key={label} className="contents">
                  <dt className="text-slate-700">{label}</dt>
                  <dd className="break-all text-slate-900">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Card>
      </div>
    </Container>
  );
}