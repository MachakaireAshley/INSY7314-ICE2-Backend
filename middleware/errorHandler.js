// ============================================================
// Global error handling middleware
// ============================================================
const errorHandler = (err, req, res, next) => {
  // Log the error for debugging (in development)
  console.error('Error:', err.message);

  // Send a generic 500 response (do not expose error details to client)
  res.status(500).json({
    error: 'Something went wrong on the server'
  });
};

module.exports = errorHandler;