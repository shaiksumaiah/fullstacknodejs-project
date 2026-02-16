const whitelistStr = process.env.IP_WHITELIST || '127.0.0.1,::1';
const whitelist = whitelistStr.split(',').map(ip => ip.trim());

const whitelistMiddleware = (req, res, next) => {
    const clientIp = req.ip || req.connection.remoteAddress;

    // Basic check (might need more robust handling for proxy/x-forwarded-for if behind LB)
    const isAllowed = whitelist.some(ip => {
        // Normalize localhost
        if (ip === '127.0.0.1' && (clientIp === '::ffff:127.0.0.1' || clientIp === '::1')) return true;
        return clientIp === ip;
    });

    if (!isAllowed) {
        console.log(`Blocked IP: ${clientIp}`);
        return res.status(403).json({ message: 'Access denied. Your IP is not whitelisted.' });
    }
    next();
};

module.exports = whitelistMiddleware;
