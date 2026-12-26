const express = require("express");
const router = express.Router();
const { SpareOrder, ModificationOrder } = require("../models/order");
const { protect } = require("../middleware/authmiddleware");

// 1. PLACE NEW ORDER (Alag-alag collection mein save karega)
router.post("/", protect, async (req, res) => {
  try {
    const {
      orderType,
      customerName,
      customerPhone,
      vehicleInfo,
      deliveryMode,
      deliveryAddress,
      paymentMethod,
      items,
      totalAmount,
    } = req.body;

    if (!items || items.length === 0 || !totalAmount) {
      return res.status(400).json({
        success: false,
        message: "Order items and total amount are required.",
      });
    }

    const finalName = customerName || req.user.name;
    const finalPhone = customerPhone || req.user.phone;

    if (!finalPhone) {
      return res.status(400).json({
        success: false,
        message: "Customer phone number is required.",
      });
    }

    const TargetModel =
      orderType === "modification" ? ModificationOrder : SpareOrder;

    const newOrder = await TargetModel.create({
      userId: req.user._id,
      customerName: finalName,
      customerPhone: finalPhone,
      customerEmail: req.user.email,
      vehicleInfo: vehicleInfo || "",
      deliveryMode: deliveryMode || "pickup",
      deliveryAddress:
        deliveryAddress || "Workshop Pickup - Rahul Motors, Palwal",
      paymentMethod: paymentMethod || "cash",
      items,
      totalAmount: Number(totalAmount),
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully!",
      order: newOrder,
    });
  } catch (error) {
    console.error("Create order error:", error.message);
    return res.status(500).json({
      success: false,
      message: "Failed to save order.",
    });
  }
});

// 2. GET LOGGED-IN USER'S ORDERS
router.get("/my-orders", protect, async (req, res) => {
  try {
    const [spareOrders, modOrders] = await Promise.all([
      SpareOrder.find({ userId: req.user._id }).lean(),
      ModificationOrder.find({ userId: req.user._id }).lean(),
    ]);

    const orders = [
      ...spareOrders.map((o) => ({ ...o, orderType: "spare-parts" })),
      ...modOrders.map((o) => ({ ...o, orderType: "modification" })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({ success: true, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to load orders." });
  }
});

// 3. GET ALL ORDERS (Admin Dashboard ke liye)
router.get("/all", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin only." });
    }

    const [spareOrders, modOrders] = await Promise.all([
      SpareOrder.find().lean(),
      ModificationOrder.find().lean(),
    ]);

    const orders = [
      ...spareOrders.map((o) => ({ ...o, orderType: "spare-parts" })),
      ...modOrders.map((o) => ({ ...o, orderType: "modification" })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    return res.status(200).json({ success: true, orders });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Failed to load orders." });
  }
});

// 4. UPDATE ORDER STATUS (Admin Dashboard ke liye)
router.put("/:id/status", protect, async (req, res) => {
  try {
    if (req.user.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin only." });
    }

    const { status, orderType } = req.body;
    const TargetModel =
      orderType === "modification" ? ModificationOrder : SpareOrder;

    const order = await TargetModel.findByIdAndUpdate(
      req.params.id,
      { status },
      { returnDocument: "after" }
    );

    if (!order) {
      return res.status(404).json({ success: false, message: "Order not found." });
    }

    return res.status(200).json({ success: true, order });
  } catch (error) {
    return res.status(500).json({ success: false, message: "Update failed." });
  }
});

module.exports = router;
