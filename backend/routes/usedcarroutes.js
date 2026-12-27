const express = require("express");
const router = express.Router();
const UsedCar = require("../models/usedcar");
const { protect } = require("../middleware/authmiddleware");
const { upload } = require("../utils/cloudinary");

// 1. GET ALL CARS (Public)
router.get("/", async (req, res) => {
  try {
    const cars = await UsedCar.find().sort({ createdAt: -1 });
    return res.status(200).json({ success: true, cars });
  } catch (error) {
    console.error("Fetch cars error:", error.message);
    return res.status(500).json({ success: false, message: "Failed to load cars." });
  }
});

// 2. POST A CAR (Protected + Multiple Cloudinary Images)
router.post("/", protect, upload.array("images", 6), async (req, res) => {
  try {
    const { name, variant, year, km, fuel, transmission, owners, price, description } = req.body;

    if (!name || !year || !km || !price) {
      return res.status(400).json({
        success: false,
        message: "Car model, year, km and price are required.",
      });
    }

    const uploadedUrls =
      req.files && req.files.length > 0
        ? req.files.map((file) => file.path || file.secure_url)
        : ["/used/swift.webp"];

    const newCar = await UsedCar.create({
      ownerId: req.user._id,
      ownerName: req.user.name,
      ownerMobile: req.user.phone || "9350877933",
      name: name.trim(),
      variant: variant?.trim() || "Standard",
      year: Number(year),
      km: Number(km),
      fuel: fuel || "Petrol",
      transmission: transmission || "Manual",
      owners: Number(owners) || 1,
      price: Number(price),
      image: uploadedUrls[0], // Main cover photo
      images: uploadedUrls,   // Multiple gallery photos
      description:
        description?.trim() ||
        `Direct owner listing by ${req.user.name}. Contact Rahul Motors for inspection & test drive.`,
      features: [`${fuel || "Petrol"} Engine`, transmission || "Manual", "Owner Listed"],
      isUserListed: true,
    });

    return res.status(201).json({
      success: true,
      message: "Car listed successfully!",
      car: newCar,
    });
  } catch (error) {
    console.error("Post car error:", error.message);
    return res.status(500).json({ success: false, message: "Failed to list car." });
  }
});

// 3. DELETE CAR (Owner or Admin only)
router.delete("/:id", protect, async (req, res) => {
  try {
    const car = await UsedCar.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: "Car not found." });
    }

    const isOwner = car.ownerId.toString() === req.user._id.toString();
    const isAdmin = req.user.role === "admin";

    if (!isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not authorized to delete this listing.",
      });
    }

    await car.deleteOne();
    return res.status(200).json({ success: true, message: "Car listing removed." });
  } catch (error) {
    console.error("Delete car error:", error.message);
    return res.status(500).json({ success: false, message: "Failed to delete car." });
  }
});

module.exports = router;
