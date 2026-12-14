import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Ride from "@/models/Ride";
import User from "@/models/User";
export const runtime = "nodejs";
export async function POST(request, { params }) {
  try {
    const session = await getSession();
    if (!session?.sub || session.role !== "driver") return NextResponse.json({ error: "Driver login required." }, { status: 401 });
    const { amount, message = "" } = await request.json();
    const offerAmount = Number(amount);
    if (!Number.isFinite(offerAmount) || offerAmount < 50) return NextResponse.json({ error: "Valid fare enter karein." }, { status: 400 });
    await connectDB();
    const { id } = await params;
    const [ride, driver] = await Promise.all([Ride.findById(id), User.findById(session.sub)]);
    if (!ride || ride.status !== "requested") return NextResponse.json({ error: "Yeh ride ab available nahi." }, { status: 404 });
    if (driver.driverProfile?.vehicleType !== ride.rideType) return NextResponse.json({ error: "Aapki vehicle category match nahi karti." }, { status: 403 });
    if (ride.offers.some((o) => String(o.driver) === session.sub)) return NextResponse.json({ error: "Aap pehle offer bhej chuke hain." }, { status: 409 });
    ride.offers.push({ driver: session.sub, amount: offerAmount, message: String(message).slice(0,160) });
    await ride.save();
    return NextResponse.json({ ok: true, offer: ride.offers.at(-1) }, { status: 201 });
  } catch (error) { console.error("offer:", error); return NextResponse.json({ error: "Offer send nahi hua." }, { status: 500 }); }
}