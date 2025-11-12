// backend/server.js (COMPLETE FIX FOR CORS + MongoDB)
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// 🔥 FIX: CORS Configuration - Allow both CRA (3000) and Vite (5173)
app.use(cors({
    origin: ['http://localhost:3000', 'http://localhost:5173'],
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

// Body parsing middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// 🔥 FIX: MongoDB Connection (removed deprecated options)
mongoose.connect(process.env.MONGODB_URI)
.then(() => {
    console.log('✅ MongoDB Connected Successfully');
    console.log('📊 Database:', mongoose.connection.name);
})
.catch((err) => {
    console.error('❌ MongoDB Connection Error:', err);
    process.exit(1);
});

// 🔥 FIX: Middleware to convert _id to id for frontend compatibility
app.use((req, res, next) => {
    const originalJson = res.json;
    res.json = function(data) {
        if (data) {
            data = convertMongoId(data);
        }
        return originalJson.call(this, data);
    };
    next();
});

// Helper function to convert MongoDB _id to id
function convertMongoId(obj) {
    if (Array.isArray(obj)) {
        return obj.map(item => convertMongoId(item));
    }
    
    if (obj && typeof obj === 'object' && obj._id) {
        const newObj = { ...obj };
        
        // Handle Mongoose documents
        if (obj._doc) {
            Object.assign(newObj, obj._doc);
        }
        
        // Convert main _id to id
        newObj.id = newObj._id.toString();
        
        // Convert nested credentials array
        if (newObj.credentials && Array.isArray(newObj.credentials)) {
            newObj.credentials = newObj.credentials.map(cred => {
                const credObj = cred._doc || cred;
                return {
                    ...credObj,
                    id: credObj._id?.toString() || credObj.id,
                    _id: undefined // Remove _id from response
                };
            });
        }
        
        // Convert nested vulnerabilities array
        if (newObj.vulnerabilities && Array.isArray(newObj.vulnerabilities)) {
            newObj.vulnerabilities = newObj.vulnerabilities.map(vuln => {
                const vulnObj = vuln._doc || vuln;
                return {
                    ...vulnObj,
                    id: vulnObj._id?.toString() || vulnObj.id,
                    _id: undefined // Remove _id from response
                };
            });
        }
        
        return newObj;
    }
    
    return obj;
}

// API Routes
const clientRoutes = require('./routes/clients');
app.use('/api/clients', clientRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
    res.json({ 
        status: 'OK', 
        message: 'MAYONG API Server is running',
        mongodb: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected',
        database: mongoose.connection.name,
        timestamp: new Date().toISOString()
    });
});

// Root endpoint
app.get('/', (req, res) => {
    res.json({ 
        message: 'MAYONG Dark Web Monitoring API',
        version: '1.0.0',
        endpoints: {
            health: '/api/health',
            clients: '/api/clients'
        }
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        message: 'Route not found',
        path: req.path,
        method: req.method
    });
});

// Global error handler
app.use((err, req, res, next) => {
    console.error('❌ Server Error:', err.stack);
    res.status(err.status || 500).json({ 
        message: err.message || 'Something went wrong!', 
        error: process.env.NODE_ENV === 'development' ? err.stack : undefined 
    });
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
    console.log('='.repeat(50));
    console.log('🚀 MAYONG Backend Server Started');
    console.log('='.repeat(50));
    console.log(`📡 Server running on: http://localhost:${PORT}`);
    console.log(`🔍 Health check: http://localhost:${PORT}/api/health`);
    console.log(`📊 API base URL: http://localhost:${PORT}/api`);
    console.log('='.repeat(50));
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('⚠️  SIGTERM signal received: closing HTTP server');
    server.close(() => {
        console.log('✅ HTTP server closed');
        mongoose.connection.close(false, () => {
            console.log('✅ MongoDB connection closed');
            process.exit(0);
        });
    });
});

process.on('SIGINT', () => {
    console.log('\n⚠️  SIGINT signal received: closing HTTP server');
    server.close(() => {
        console.log('✅ HTTP server closed');
        mongoose.connection.close(false, () => {
            console.log('✅ MongoDB connection closed');
            process.exit(0);
        });
    });
});

module.exports = app;