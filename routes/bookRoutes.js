// ============================================================
// Import express and the router
// ============================================================
const express = require('express');
const router = express.Router();

// Import controller functions
const {
  getAllBooks,
  getBookById,
  createBook
} = require('../controllers/bookController');

// Import validation middleware
const validateBookInput = require('../middleware/validateBookInput');

// ============================================================
// Define routes
// ============================================================
// GET all books
router.get('/', getAllBooks);

// GET a single book by id
router.get('/:id', getBookById);

// POST a new book (with validation)
router.post('/', validateBookInput, createBook);

// ============================================================
// Export the router
// ============================================================
module.exports = router;