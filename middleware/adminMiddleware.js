/**
 * Admin-only middleware — checks if authenticated user has role 'admin'
 */
const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Access denied. Admin privileges required.'));
  }
};

module.exports = { adminOnly };
