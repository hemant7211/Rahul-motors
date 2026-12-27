const express = require('express');
const router = express.Router();
const multer = require('multer');
const verifyAdmin = require('../middleware/adminmiddleware');

const { SpareOrder, ModificationOrder } = require('../models/order');
const User = require('../models/User');
const UsedCar = require('../models/usedcar');

// Multer setup (FormData fields aur file read karne ke liye)
const upload = multer({ storage: multer.memoryStorage() });

// 1. Admin Dashboard ka saara data ek saath laana
router.get('/dashboard', verifyAdmin, async (req, res) => {
  try {
    const spareOrders = await SpareOrder.find().sort({ createdAt: -1 }).lean();
    const modOrders = await ModificationOrder.find().sort({ createdAt: -1 }).lean();

    const orders = [
      ...spareOrders.map((o) => ({ ...o, orderType: 'Spare Parts' })),
      ...modOrders.map((o) => ({ ...o, orderType: 'Modification' })),
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    const cars = await UsedCar.find().sort({ createdAt: -1 });
    const users = await User.find().select('-password');

    res.json({
      stats: {
        totalOrders: orders.length,
        totalCars: cars.length,
        totalUsers: users.length,
      },
      orders,
      cars,
      users,
    });
  } catch (err) {
    console.error('Admin Dashboard Error:', err);
    res.status(500).json({ message: 'Admin data load karne mein error aaya', error: err.message });
  }
});

// 2. Kisi Order ka Status update karna
router.put('/orders/:id/status', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    let updatedOrder = await SpareOrder.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!updatedOrder) {
      updatedOrder = await ModificationOrder.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true }
      );
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: 'Order status update nahi ho paya', error: err.message });
  }
});

// 3. Nayi Used Car add karna
router.post('/cars', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    const newCar = new UsedCar({
      ...req.body,
      isUserListed: true,
    });
    await newCar.save();
    res.status(201).json(newCar);
  } catch (err) {
    res.status(400).json({ message: 'Car add karne mein error aaya', error: err.message });
  }
});

// 4. Pehle se maujood Used Car ko EDIT / UPDATE karna
router.put('/cars/:id', verifyAdmin, upload.single('image'), async (req, res) => {
  try {
    const updatedCar = await UsedCar.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: 'Car nahi mili' });
    }

    res.json(updatedCar);
  } catch (err) {
    res.status(400).json({ message: 'Car update karne mein error aaya', error: err.message });
  }
});

// 5. Koi Used Car delete karna
router.delete('/cars/:id', verifyAdmin, async (req, res) => {
  try {
    await UsedCar.findByIdAndDelete(req.params.id);
    res.json({ message: 'Car delete ho gayi' });
  } catch (err) {
    res.status(500).json({ message: 'Car delete nahi ho payi', error: err.message });
  }
});

module.exports = router;
