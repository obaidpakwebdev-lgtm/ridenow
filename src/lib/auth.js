import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "ridenow_session";
const secret = () => {
  if (!process.env.JWT_SECRET) throw new Error("JWT_SECRET is missing.");
  return new TextEncoder().encode(process.env.JWT_SECRET);
};

export async function createSession(user) {
  const token = await new SignJWT({ sub: String(user._id), role: user.role, name: user.name, email: user.email })
    .setProtectedHeader({ alg: "HS256" }).setIssuedAt().setExpirationTime("7d").sign(secret());
  const store = await cookies();
  store.set(COOKIE, token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax", path: "/", maxAge: 60 * 60 * 24 * 7 });
}

export async function getSession() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  try { const { payload } = await jwtVerify(token, secret()); return payload; }
  catch { return null; }
}

export async function destroySession() {
  const store = await cookies();
  store.set(COOKIE, "", { httpOnly: true, path: "/", maxAge: 0 });
}

export async function requireSession() {
  const session = await getSession();
  if (!session?.sub) return null;
  return session;
}