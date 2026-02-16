const jwt = require('jsonwebtoken');
const { redisClient, getRedisStatus, memoryBlacklist } = require('../config/redis');

const authMiddleware = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    const token = authHeader.split(' ')[1];

    try {
        // Check if token is blacklisted in Redis (if available)
        if (getRedisStatus()) {
            const isBlacklisted = await redisClient.get(`blacklist_${token}`);
            if (isBlacklisted) {
                return res.status(401).json({ message: 'Token is invalidated. Please login again.' });
            }
        } else {
            // Fallback to in-memory blacklist
            if (memoryBlacklist.has(token)) {
                return res.status(401).json({ message: 'Token is invalidated. Please login again.' });
            }
        }

        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        req.user = decoded;
        next();
    } catch (error) {
        res.status(401).json({ message: 'Invalid or expired token.' });
    }
};

module.exports = authMiddleware;
