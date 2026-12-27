const express = require('express');
const router = express.Router();
const verifyAdmin = require('../middleware/adminmiddleware');
const { upload } = require('../utils/cloudinary');

const { SpareOrder, ModificationOrder } = require('../models/order');
const User = require('../models/User');
const UsedCar = require('../models/usedcar');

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

// 3. Nayi Used Car add karna (Multiple Cloudinary Images ke saath)
router.post('/cars', verifyAdmin, upload.array('images', 6), async (req, res) => {
  try {
    const uploadedUrls =
      req.files && req.files.length > 0
        ? req.files.map((file) => file.path || file.secure_url)
        : ['/used/swift.webp'];

    const newCar = await UsedCar.create({
      ownerId: req.user._id,
      ownerName: req.user.name || 'Rahul Motors',
      ownerMobile: req.user.phone || '9350877933',
      ...req.body,
      image: uploadedUrls[0],
      images: uploadedUrls,
      isUserListed: true,
    });

    res.status(201).json(newCar);
  } catch (err) {
    console.error('Admin Add Car Error:', err);
    res.status(400).json({ message: 'Car add karne mein error aaya', error: err.message });
  }
});

// 4. Pehle se maujood Used Car ko EDIT / UPDATE karna (Multiple Images ke saath)
router.put('/cars/:id', verifyAdmin, upload.array('images', 6), async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.files && req.files.length > 0) {
      const uploadedUrls = req.files.map((file) => file.path || file.secure_url);
      updateData.image = uploadedUrls[0];
      updateData.images = uploadedUrls;
    }

    const updatedCar = await UsedCar.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ message: 'Car nahi mili' });
    }

    res.json(updatedCar);
  } catch (err) {
    console.error('Admin Edit Car Error:', err);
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
