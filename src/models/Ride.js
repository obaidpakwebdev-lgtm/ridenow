import mongoose from "mongoose";
const OfferSchema = new mongoose.Schema({
  driver: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  amount: { type: Number, required: true, min: 50 },
  message: { type: String, maxlength: 160, default: "" },
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" }
}, { timestamps: true });
const RideSchema = new mongoose.Schema({
  passenger: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  pickup: { type: String, required: true },
  destination: { type: String, required: true },
  rideType: { type: String, enum: ["bike", "mini", "comfort"], required: true },
  offeredFare: { type: Number, required: true, min: 50 },
  finalFare: Number,
  paymentMethod: { type: String, enum: ["online", "cash"], default: "online" },
  paymentStatus: { type: String, enum: ["unpaid", "pending", "paid", "failed", "refunded"], default: "unpaid" },
  status: { type: String, enum: ["requested", "accepted", "driver_arriving", "in_progress", "completed", "cancelled"], default: "requested" },
  offers: [OfferSchema],
  selectedDriver: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  requestedAt: { type: Date, default: Date.now },
  completedAt: Date
}, { timestamps: true });
RideSchema.index({ status: 1, rideType: 1, createdAt: -1 });
export default mongoose.models.Ride || mongoose.model("Ride", RideSchema);