import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Ride from "@/models/Ride";
export const runtime = "nodejs";
const transitions = { driver_arriving: ["accepted"], in_progress: ["driver_arriving"], completed: ["in_progress"], cancelled: ["requested","accepted","driver_arriving"] };
export async function PATCH(request, { params }) {
  try {
    const session = await getSession();
    if (!session?.sub) return NextResponse.json({ error: "Login required." }, { status: 401 });
    const { status } = await request.json();
    if (!transitions[status]) return NextResponse.json({ error: "Invalid status." }, { status: 400 });
    await connectDB();
    const { id } = await params;
    const ride = await Ride.findById(id);
    if (!ride) return NextResponse.json({ error: "Ride nahi mili." }, { status: 404 });
    const passengerOwns = String(ride.passenger) === session.sub;
    const driverOwns = String(ride.selectedDriver) === session.sub;
    if (status === "cancelled" ? (!passengerOwns && !driverOwns) : !driverOwns) return NextResponse.json({ error: "Permission denied." }, { status: 403 });
    if (!transitions[status].includes(ride.status)) return NextResponse.json({ error: "Yeh status change allowed nahi." }, { status: 409 });
    ride.status = status;
    if (status === "completed") { ride.completedAt = new Date(); await ride.populate("selectedDriver"); ride.selectedDriver.totalRides += 1; await ride.selectedDriver.save(); }
    await ride.save();
    return NextResponse.json({ ride });
  } catch (error) { console.error("ride status:", error); return NextResponse.json({ error: "Ride status update nahi hua." }, { status: 500 }); }
}