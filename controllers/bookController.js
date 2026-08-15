// ============================================================
// Temporary in‑memory data store (will be reset on server restart)
// ============================================================
const books = [
  {
    id: 'b1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    genre: 'Classic',
    year: 1925
  },
  {
    id: 'b2',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    genre: 'Fiction',
    year: 1960
  }
];

// ============================================================
// GET /api/books  – fetch all books (with safe fields)
// ============================================================
const getAllBooks = (req, res) => {
  // We return only the fields we want (excluding any sensitive ones)
  const safeBooks = books.map(({ id, title, author, genre, year }) => ({
    id,
    title,
    author,
    genre,
    year
  }));

  res.status(200).json({
    count: safeBooks.length,
    data: safeBooks
  });
};

// ============================================================
// GET /api/books/:id – fetch a single book by its id
// ============================================================
const getBookById = (req, res) => {
  const { id } = req.params;

  // Basic format check (alphanumeric, underscore, hyphen only)
  if (!/^[a-zA-Z0-9-_]+$/.test(id)) {
    return res.status(400).json({ error: 'Invalid book ID format' });
  }

  const book = books.find((item) => item.id === id);

  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }

  res.status(200).json({ data: book });
};

// ============================================================
// POST /api/books – create a new book
// ============================================================
const createBook = (req, res) => {
  const { title, author, genre, year } = req.body;

  // Generate a new id (e.g., b3, b4, ...)
  const newId = `b${books.length + 1}`;

  const newBook = {
    id: newId,
    title,
    author,
    genre,
    year
  };

  books.push(newBook);

  res.status(201).json({
    message: 'Book created',
    data: newBook
  });
};

// ============================================================
// Export the controller functions
// ============================================================
module.exports = {
  getAllBooks,
  getBookById,
  createBook
};