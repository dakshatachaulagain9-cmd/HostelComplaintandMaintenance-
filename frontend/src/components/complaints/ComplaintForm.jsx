import { useState } from "react";
import Card from "../ui/Card";
import Input from "../ui/Input";
import Button from "../ui/Button";
import Alert from "../ui/Alert";
import { validateComplaint } from "../../utils/validators";

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTO_SIZE = 3 * 1024 * 1024;

export default function ComplaintForm({
  initial,
  title,
  submitLabel,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState({
    title: initial?.title ?? "",
    category: initial?.category ?? "",
    description: initial?.description ?? "",
  });
  const [photo, setPhoto] = useState(null);
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function clearPhoto(input) {
    setPhoto(null);
    setPreview("");
    if (input) input.value = "";
  }

  function handlePhotoChange(e) {
    const file = e.target.files[0];
    if (preview) URL.revokeObjectURL(preview);
    if (!file) {
      clearPhoto();
      setErrors({ ...errors, photo: "" });
      return;
    }
    if (!PHOTO_TYPES.includes(file.type)) {
      clearPhoto(e.target);
      setErrors({ ...errors, photo: "Photo must be a JPG, PNG or WEBP image" });
      return;
    }
    if (file.size > MAX_PHOTO_SIZE) {
      clearPhoto(e.target);
      setErrors({ ...errors, photo: "Photo must be 3 MB or smaller" });
      return;
    }
    setErrors({ ...errors, photo: "" });
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setServerError("");
    const nextErrors = validateComplaint(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;
    const data = new FormData();
    data.append("title", form.title.trim());
    data.append("category", form.category.trim());
    data.append("description", form.description.trim());
    if (photo) data.append("photo", photo);
    setSubmitting(true);
    try {
      await onSubmit(data);
    } catch (error) {
      setServerError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card className="mb-6">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mt-4 flex flex-col gap-4"
      >
        <Alert>{serverError}</Alert>
        <Input
          id="complaint-title"
          name="title"
          label="Title"
          placeholder="For example Fan not working"
          value={form.title}
          onChange={handleChange}
          error={errors.title}
        />
        <Input
          id="complaint-category"
          name="category"
          label="Category"
          placeholder="For example Electricity"
          value={form.category}
          onChange={handleChange}
          error={errors.category}
        />
        <Input
          id="complaint-description"
          name="description"
          label="Description"
          placeholder="Describe the problem"
          value={form.description}
          onChange={handleChange}
          error={errors.description}
        />
        <div>
          <label
            htmlFor="complaint-photo"
            className="text-sm font-medium text-slate-900"
          >
            Photo (optional)
          </label>
          <input
            id="complaint-photo"
            name="photo"
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={handlePhotoChange}
            className="mt-2 block w-full text-sm text-slate-600 file:mr-3 file:cursor-pointer file:rounded-lg file:border file:border-[#2c4940] file:bg-transparent file:px-4 file:py-2 file:text-sm file:font-semibold file:text-slate-900"
          />
          <p className="mt-1 text-xs text-slate-600">
            JPG, PNG or WEBP, up to 3 MB.
            {initial?.photo_path &&
              " Choose a new photo to replace the current one."}
          </p>
          {errors.photo && (
            <p className="mt-1 text-sm text-[#f2a883]">{errors.photo}</p>
          )}
          {preview && (
            <img
              src={preview}
              alt="Selected photo preview"
              className="mt-3 h-40 w-full rounded-xl object-cover sm:w-64"
            />
          )}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button type="submit" disabled={submitting}>
            {submitting ? "Saving..." : submitLabel}
          </Button>
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        </div>
      </form>
    </Card>
  );
}