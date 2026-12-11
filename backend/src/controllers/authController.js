import bcrypt from "bcryptjs";
import { AppError } from "../utils/AppError.js";
import { validateRegister, validateLogin } from "../utils/validator.js";
import {signToken,COOKIE_NAME, cookieOptions,clearCookieOptions,} from "../utils/token.js";
import { createHosteller, findByEmail,findById,} from "../model/hostellerModel.js";

export async function register(req, res) {
  const error = validateRegister(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const name = req.body.name.trim();
  const email = req.body.email.trim().toLowerCase();
  const phone = req.body.phone || null;
  const existing = await findByEmail(email);
  if (existing) {
    throw new AppError("Email already registered", 409);
  }
  const passwordHash = await bcrypt.hash(req.body.password, 10);
  const hosteller = await createHosteller(name, email, phone, passwordHash);
  res.status(201).json({ message: "Registered successfully", hosteller });
}

export async function login(req, res) {
  const error = validateLogin(req.body);
  if (error) {
    throw new AppError(error, 400);
  }
  const email = req.body.email.trim().toLowerCase();
  const hosteller = await findByEmail(email);
  const passwordMatches = hosteller
    ? await bcrypt.compare(req.body.password, hosteller.password_hash)
    : false;
  if (!hosteller || !passwordMatches) {
    throw new AppError("Invalid email or password", 401);
  }
  const token = signToken(hosteller.hosteller_id);
  res.cookie(COOKIE_NAME, token, cookieOptions);
  res.json({
    message: "Logged in successfully",
    user: {
      hosteller_id: hosteller.hosteller_id,
      name: hosteller.name,
      email: hosteller.email,
      phone: hosteller.phone,
      role: hosteller.role,
      created_at: hosteller.created_at,
    },
  });
}
 export async function me(req, res) {
  const user = await findById(req.userId);
  if (!user) {
    throw new AppError("User no longer exists", 401);
  }
  res.json({ user });
}

export function logout(req, res) {
  res.clearCookie(COOKIE_NAME, clearCookieOptions);
  res.json({ message: "Logged out successfully" });
}