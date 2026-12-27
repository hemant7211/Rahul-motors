const mongoose = require("mongoose");

const usedcarSchema = new mongoose.Schema(
  {
    ownerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    ownerName: { type: String, required: true, trim: true },
    ownerMobile: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    variant: { type: String, default: "Standard", trim: true },
    year: { type: Number, required: true },
    km: { type: Number, required: true },
    fuel: {
      type: String,
      enum: ["Petrol", "Diesel", "CNG"],
      default: "Petrol",
    },
    transmission: {
      type: String,
      enum: ["Manual", "Automatic"],
      default: "Manual",
    },
    owners: { type: Number, default: 1 },
    price: { type: Number, required: true },
    image: { type: String, required: true }, // Main cover photo
    images: [{ type: String }], // Multiple gallery photos
    description: { type: String, trim: true },
    features: [{ type: String }],
    isUserListed: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("usedcar", usedcarSchema);
