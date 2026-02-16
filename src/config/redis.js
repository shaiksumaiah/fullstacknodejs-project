const { createClient } = require('redis');

const redisClient = createClient({
    url: process.env.REDIS_URL || 'redis://localhost:6379'
});

// Simple in-memory fallback for when Redis is not available
const memoryBlacklist = new Set();
const memoryRefreshTokens = new Map();

redisClient.on('error', (err) => {
    // console.log('Redis Client Error', err);
});

let isRedisConnected = false;

(async () => {
    try {
        await redisClient.connect();
        console.log('✅ Connected to Redis');
        isRedisConnected = true;
    } catch (err) {
        console.log('⚠️ Redis not available. Using in-memory fallback for rate limiting/blacklisting.');
    }
})();

module.exports = {
    redisClient,
    getRedisStatus: () => isRedisConnected,
    memoryBlacklist,
    memoryRefreshTokens
};
