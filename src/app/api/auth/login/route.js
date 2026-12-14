import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createSession } from "@/lib/auth";
export const runtime = "nodejs";
export async function POST(request) {
  try {
    const { email = "", password = "" } = await request.json();
    await connectDB();
    const user = await User.findOne({ email: String(email).trim().toLowerCase() }).select("+password");
    if (!user || !(await bcrypt.compare(String(password), user.password))) return NextResponse.json({ error: "Email ya password ghalat hai." }, { status: 401 });
    await createSession(user);
    return NextResponse.json({ user: { id: user._id, name: user.name, email: user.email, role: user.role } });
  } catch (error) {
    console.error("login:", error);
    return NextResponse.json({ error: "Login filhal nahi ho saka." }, { status: 500 });
  }
}