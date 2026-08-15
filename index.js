// ============================================================
// 1. Load environment variables from .env file
// ============================================================
require('dotenv').config();

// ============================================================
// 2. Import required modules
// ============================================================
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const https = require('https');
const fs = require('fs');
const path = require('path');

// Import our route files (we'll create these later)
const bookRoutes = require('./routes/bookRoutes');
const errorHandler = require('./middleware/errorHandler');

// ============================================================
// 3. Create the Express app
// ============================================================
const app = express();

// ============================================================
// 4. Read environment variables
// ============================================================
const PORT = process.env.PORT || 4000;
const USE_HTTPS = process.env.USE_HTTPS === 'true';
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

// ============================================================
// 5. Security & middleware setup
// ============================================================

// Remove the default "X-Powered-By" header (security)
app.disable('x-powered-by');

// Helmet: sets various HTTP headers for security
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        scriptSrc: ["'self'"],
        styleSrc: ["'self'"],
        imgSrc: ["'self'", "data:"],
        connectSrc: ["'self'", CLIENT_ORIGIN],
        objectSrc: ["'none'"],
        baseUri: ["'self'"],
        frameAncestors: ["'none'"]
      }
    },
    crossOriginResourcePolicy: { policy: 'same-site' }
  })
);

// CORS: allow the frontend (React app) to access this API
app.use(
  cors({
    origin: CLIENT_ORIGIN,               // only this origin is allowed
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
  })
);

// Parse JSON bodies with a size limit
app.use(express.json({ limit: '10kb' }));

// ============================================================
// 6. Root and health routes (for testing)
// ============================================================
app.get('/', (req, res) => {
  res.status(200).json({
    app: process.env.APP_NAME || 'SecureAPI',
    message: 'API is running securely'
  });
});

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    protocol: USE_HTTPS ? 'HTTPS' : 'HTTP'
  });
});

// ============================================================
// 7. Mount our main resource routes
// ============================================================
app.use('/api/books', bookRoutes);   // all book endpoints start with /api/books

// ============================================================
// 8. 404 handler for any unmatched routes
// ============================================================
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ============================================================
// 9. Global error handler (catches all errors)
// ============================================================
app.use(errorHandler);

// ============================================================
// 10. Start the server (HTTP or HTTPS)
// ============================================================
if (USE_HTTPS) {
  const keyPath = process.env.SSL_KEY_PATH || path.join(__dirname, 'certs', 'localhost-key.pem');
  const certPath = process.env.SSL_CERT_PATH || path.join(__dirname, 'certs', 'localhost-cert.pem');
  const httpsOptions = {
    key: fs.readFileSync(keyPath),
    cert: fs.readFileSync(certPath)
  };
  https.createServer(httpsOptions, app).listen(PORT, () => {
    console.log(`HTTPS server running on port ${PORT}`);
  });
} else {
  app.listen(PORT, () => {
    console.log(`HTTP server running on port ${PORT}`);
  });
}