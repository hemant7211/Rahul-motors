const mongoose = require("mongoose");

const orderItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, default: "" },
  price: { type: Number, required: true },
  labour: { type: Number, default: 0 },
  quantity: { type: Number, default: 1 },
});

const baseOrderFields = {
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
  customerName: { type: String, required: true, trim: true },
  customerPhone: { type: String, required: true, trim: true },
  customerEmail: { type: String, trim: true },
  vehicleInfo: { type: String, default: "" },
  deliveryMode: {
    type: String,
    enum: ["pickup", "delivery", "workshop"],
    default: "pickup",
  },
  deliveryAddress: {
    type: String,
    default: "Workshop Pickup - Rahul Motors, Palwal",
  },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Completed", "Cancelled"],
    default: "Pending",
  },
};

// Yeh MongoDB mein 2 alag folders (collections) banayenge:
// 1. "spareorders"
// 2. "modificationorders"
const SpareOrder = mongoose.model("SpareOrder", new mongoose.Schema(baseOrderFields, { timestamps: true }));
const ModificationOrder = mongoose.model("ModificationOrder", new mongoose.Schema(baseOrderFields, { timestamps: true }));

module.exports = { SpareOrder, ModificationOrder };
