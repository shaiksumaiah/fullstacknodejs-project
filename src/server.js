require('dotenv').config();
const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');
const whitelistMiddleware = require('./middleware/whitelist');

const app = express();

// Trust proxy if behind a load balancer (important for rate limiting and IP whitelisting)
app.set('trust proxy', true);

// Global Middlewares
app.use(cors());
app.use(express.json());

// Apply IP Whitelisting globally (as per requirement: "Allow API access ONLY from whitelisted IPs")
app.use(whitelistMiddleware);

// Routes
app.use('/api/auth', authRoutes);

// Health check
app.get('/health', (req, res) => {
    res.json({ status: 'OK', timestamp: new Date() });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
