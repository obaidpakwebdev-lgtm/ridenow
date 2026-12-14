import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Ride from "@/models/Ride";
import User from "@/models/User";
export const runtime = "nodejs";
export async function GET() {
  try {
    const session = await getSession();
    if (!session?.sub) return NextResponse.json({ error: "Login required." }, { status: 401 });
    await connectDB();
    let rides;
    if (session.role === "driver") {
      const driver = await User.findById(session.sub);
      rides = await Ride.find({ $or: [{ status: "requested", rideType: driver?.driverProfile?.vehicleType }, { selectedDriver: session.sub }] })
        .populate("passenger", "name phone").populate("selectedDriver", "name phone driverProfile").populate("offers.driver", "name phone driverProfile").sort({ createdAt: -1 }).limit(50);
    } else {
      rides = await Ride.find({ passenger: session.sub }).populate("selectedDriver", "name phone driverProfile").sort({ createdAt: -1 }).limit(50);
    }
    return NextResponse.json({ rides });
  } catch (error) { console.error("rides get:", error); return NextResponse.json({ error: "Rides load nahi huin." }, { status: 500 }); }
}
export async function POST(request) {
  try {
    const session = await getSession();
    if (!session?.sub || session.role !== "passenger") return NextResponse.json({ error: "Passenger login required." }, { status: 401 });
    const body = await request.json();
    const pickup = String(body.pickup || "").trim(), destination = String(body.destination || "").trim();
    const rideType = body.rideType, offeredFare = Number(body.offeredFare);
    if (!pickup || !destination || pickup === destination || !["bike","mini","comfort"].includes(rideType) || !Number.isFinite(offeredFare) || offeredFare < 50) return NextResponse.json({ error: "Pickup, destination, ride type aur valid fare enter karein." }, { status: 400 });
    await connectDB();
    const ride = await Ride.create({ passenger: session.sub, pickup, destination, rideType, offeredFare, paymentMethod: body.paymentMethod === "cash" ? "cash" : "online" });
    return NextResponse.json({ ride }, { status: 201 });
  } catch (error) { console.error("ride create:", error); return NextResponse.json({ error: "Ride request create nahi hui." }, { status: 500 }); }
}