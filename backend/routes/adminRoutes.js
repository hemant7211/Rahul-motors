const express = require('express');
const router = express.Router();
const verifyAdmin = require('../middleware/adminMiddleware');

// Exact exports from your models
const { SpareOrder, ModificationOrder } = require('../models/order');
const User = require('../models/user');
const UsedCar = require('../models/usedcars'); // Apne usedcars model filename ke hisaab se check karein

// 1. Admin Dashboard ka saara data ek saath laana
router.get('/dashboard', verifyAdmin, async (req, res) => {
  try {
    const spareOrders = await SpareOrder.find().sort({ createdAt: -1 }).lean();
    const modOrders = await ModificationOrder.find().sort({ createdAt: -1 }).lean();

    // Dono orders ko tag ke saath combine karna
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

// 2. Kisi Order ka Status update karna (SpareOrder aur ModificationOrder dono mein check karega)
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
router.post('/cars', verifyAdmin, async (req, res) => {
  try {
    const newCar = new UsedCar(req.body);
    await newCar.save();
    res.status(201).json(newCar);
  } catch (err) {
    res.status(400).json({ message: 'Car add karne mein error aaya', error: err.message });
  }
});

// 4. Koi Used Car delete karna
router.delete('/cars/:id', verifyAdmin, async (req, res) => {
  try {
    await UsedCar.findByIdAndDelete(req.params.id);
    res.json({ message: 'Car delete ho gayi' });
  } catch (err) {
    res.status(500).json({ message: 'Car delete nahi ho payi', error: err.message });
  }
});

module.exports = router;
