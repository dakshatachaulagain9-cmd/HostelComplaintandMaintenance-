const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateRegister(body) {
  const { name, email, password } = body ?? {};
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string"
  ) {
    return "Name, email and password are required";
  }
  if (name.trim().length < 2) {
    return "Name must be at least 2 characters";
  }
  if (!EMAIL_REGEX.test(email.trim())) {
    return "Email is not valid";
  }
  if (password.length < 8) {
    return "Password must be at least 8 characters";
  }
  if (password.length > 72) {
    return "Password must be at most 72 characters";
  }
  return null;
}

export function validateLogin(body) {
  const { email, password } = body ?? {};
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !email.trim() ||
    !password
  ) {
    return "Email and password are required";
  }
  return null;
}

export function validateComplaint(body) {
  const { title, category, description } = body ?? {};
  if (
    typeof title !== "string" ||
    typeof category !== "string" ||
    typeof description !== "string"
  ) {
    return "Title, category and description must be text";
  }
  if (title.trim().length < 3) {
    return "Title must be at least 3 characters";
  }
  if (category.trim().length < 2) {
    return "Category must be at least 2 characters";
  }
  if (description.trim().length < 10) {
    return "Description must be at least 10 characters";
  }
  return null;
}