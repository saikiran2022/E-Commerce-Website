// middleware/auth.js
const jwt = require('jsonwebtoken');

exports.protect = (req, res, next) => {
  const token = req.header('x-auth-token');
  if (!token) return res.status(401).json({ msg: 'No token, authorization denied' });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id;
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};

exports.admin = (req, res, next) => {
  // Check if user is admin
  // Implement your admin check logic here
  next();
};