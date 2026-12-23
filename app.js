const express = require('express');

const app = express();

// Import middleware
const logger = require('./middleware/logger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const profileRoutes = require('./routes/profileRoutes');
const skillRoutes = require('./routes/skillRoutes');

// Built-in middleware
app.use(express.json());

// Custom logging middleware
app.use(logger);

// Main route
app.get('/', (req, res) => {
    res.status(200).json({
        success: true,
        message: 'Personal Portfolio Management System API is running!'
    });
});

// Profile routes
app.use('/api/profiles', profileRoutes);
app.use('/api/skills', skillRoutes);

// Handle unknown routes
app.use((req, res, next) => {
    const error = new Error(`Route not found: ${req.method} ${req.originalUrl}`);
    error.status = 404;
    next(error);
});

// Centralized error handler
app.use(errorHandler);

// Start server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
