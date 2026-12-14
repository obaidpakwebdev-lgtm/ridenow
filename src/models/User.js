import mongoose from "mongoose";
const UserSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  phone: { type: String, required: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["passenger", "driver", "admin"], default: "passenger" },
  isVerified: { type: Boolean, default: false },
  isAvailable: { type: Boolean, default: false },
  driverProfile: {
    vehicleType: { type: String, enum: ["bike", "mini", "comfort"] },
    vehicleName: String, vehicleNumber: String, licenseNumber: String,
    rating: { type: Number, default: 5 }, totalRides: { type: Number, default: 0 }
  }
}, { timestamps: true });
export default mongoose.models.User || mongoose.model("User", UserSchema);