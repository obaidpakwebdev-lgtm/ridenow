import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createSession } from "@/lib/auth";

export const runtime = "nodejs";
export async function POST(request) {
  try {
    const body = await request.json();
    const name = String(body.name || "").trim();
    const email = String(body.email || "").trim().toLowerCase();
    const phone = String(body.phone || "").trim();
    const password = String(body.password || "");
    const role = body.role === "driver" ? "driver" : "passenger";
    if (!name || !email || !phone || password.length < 8) return NextResponse.json({ error: "Name, email, phone aur kam az kam 8 characters ka password zaroori hai." }, { status: 400 });
    await connectDB();
    if (await User.findOne({ email })) return NextResponse.json({ error: "Is email se account pehle se mojood hai." }, { status: 409 });
    const user = await User.create({ name, email, phone, password: await bcrypt.hash(password, 12), role,
      ...(role === "driver" ? { driverProfile: { vehicleType: body.vehicleType, vehicleName: body.vehicleName, vehicleNumber: body.vehicleNumber, licenseNumber: body.licenseNumber } } : {}) });
    await createSession(user);
    return NextResponse.json({ user: { id: user._id, name, email, role } }, { status: 201 });
  } catch (error) {
    console.error("register:", error);
    return NextResponse.json({ error: "Account create nahi ho saka. Server configuration check karein." }, { status: 500 });
  }
}