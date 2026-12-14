import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getSession } from "@/lib/auth";
import Ride from "@/models/Ride";
export const runtime = "nodejs";
export async function POST(request, { params }) {
  try {
    const session = await getSession();
    if (!session?.sub || session.role !== "passenger") return NextResponse.json({ error: "Passenger login required." }, { status: 401 });
    const { offerId } = await request.json();
    await connectDB();
    const { id } = await params;
    const ride = await Ride.findOne({ _id: id, passenger: session.sub, status: "requested" });
    if (!ride) return NextResponse.json({ error: "Ride ab select nahi ho sakti." }, { status: 404 });
    const offer = ride.offers.id(offerId);
    if (!offer) return NextResponse.json({ error: "Offer nahi mili." }, { status: 404 });
    ride.offers.forEach((item) => { item.status = String(item._id) === String(offerId) ? "accepted" : "rejected"; });
    ride.selectedDriver = offer.driver;
    ride.finalFare = offer.amount;
    ride.status = "accepted";
    ride.paymentStatus = ride.paymentMethod === "cash" ? "unpaid" : "pending";
    await ride.save();
    return NextResponse.json({ ride });
  } catch (error) { console.error("select offer:", error); return NextResponse.json({ error: "Driver select nahi ho saka." }, { status: 500 }); }
}