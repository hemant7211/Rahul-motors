const express = require('express');
const router = express.Router();
const verifyAdmin = require('../middleware/adminmiddleware');

// Dhyan dein: Agar aapke models folder mein files small letters mein hain (jaise order.js, user.js, usedcars.js) toh unhi ke naam likhein
const Order = require('../models/order');
const User = require('../models/User');
const UsedCar = require('../models/usedcar');

// 1. Admin Dashboard ka saara data ek saath laana
router.get('/dashboard', verifyAdmin, async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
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
    res.status(500).json({ message: 'Admin data load karne mein error aaya', error: err.message });
  }
});

// 2. Kisi Order ka Status update karna
router.put('/orders/:id/status', verifyAdmin, async (req, res) => {
  try {
    const { status } = req.body;
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: 'Order status update nahi ho paya' });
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
    res.status(500).json({ message: 'Car delete nahi ho payi' });
  }
});

module.exports = router;

