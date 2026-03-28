const User = require('../models/User');
const jwt = require('jsonwebtoken');

const protect = async (req, res, next) => {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            token = req.headers.authorization.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT);

            req.user = await User.findById(decoded.id).select('-password');
            
            if (!req.user) {
                return res.status(401).json({ success: false, message: 'User not found' });
            }

            return next(); // Proceed to authorize
        } catch (err) {
            return res.status(401).json({ error: 'Not authorized, token failed', success: false });
        }
    }

    // --- CRITICAL ADDITION ---
    if (!token) {
        return res.status(401).json({ success: false, message: 'Not authorized, no token' });
    }
};

const authorize = async (req, res, next) => {
    // protect already sets req.user, so we just check the role
    if (req.user && req.user.role === 'manager') {
        next();
    } else {
        return res.status(403).json({ 
            success: false, 
            message: 'Access denied: Manager permissions required' 
        });
    }
};

module.exports = { protect, authorize };