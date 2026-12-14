import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import User from "@/models/User";
export const runtime = "nodejs";
export async function GET() {
  try {
    const session = await getSession();
    if (!session?.sub) return NextResponse.json({ user: null }, { status: 401 });
    await connectDB();
    const user = await User.findById(session.sub).select("-password");
    if (!user) return NextResponse.json({ user: null }, { status: 401 });
    return NextResponse.json({ user: { id: user._id, name: user.name, email: user.email, phone: user.phone, role: user.role, isAvailable: user.isAvailable, driverProfile: user.driverProfile } });
  } catch { return NextResponse.json({ error: "Session check failed." }, { status: 500 }); }
}