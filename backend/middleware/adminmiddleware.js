const jwt = require('jsonwebtoken');
const User = require('../models/User'); // Apne User model ka exact path rakhein

const verifyAdmin = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'Access Denied! Login token nahi mila.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Token ke andar ID kisi bhi key naam se ho, sab check karega:
    const userId = decoded.id || decoded._id || decoded.userId || (decoded.user && decoded.user.id);

    const user = await User.findById(userId).select('-password');
    if (!user) {
      return res.status(401).json({ message: 'User database mein nahi mila.' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ message: `Access Denied! Aapka role '${user.role}' hai, admin nahi.` });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({ message: 'Token Error: ' + error.message });
  }
};

module.exports = verifyAdmin;
