// ============================================================
// Allowed genres (you can expand this list)
// ============================================================
const allowedGenres = ['Classic', 'Fiction', 'Non-Fiction', 'Science Fiction', 'Fantasy', 'Mystery', 'Biography'];

// ============================================================
// Validation middleware
// ============================================================
const validateBookInput = (req, res, next) => {
  const { title, author, genre, year } = req.body;

  // 1) Check that all fields exist
  if (!title || !author || !genre || year === undefined || year === null) {
    return res.status(400).json({ error: 'All fields (title, author, genre, year) are required' });
  }

  // 2) Check that title, author, genre are strings and year is a number
  if (typeof title !== 'string' || typeof author !== 'string' || typeof genre !== 'string') {
    return res.status(400).json({ error: 'Title, author, and genre must be text values' });
  }
  if (typeof year !== 'number') {
    return res.status(400).json({ error: 'Year must be a number' });
  }

  // 3) Trim whitespace from strings
  const trimmedTitle = title.trim();
  const trimmedAuthor = author.trim();
  const trimmedGenre = genre.trim();

  // 4) Validate lengths
  if (trimmedTitle.length < 1 || trimmedTitle.length > 100) {
    return res.status(400).json({ error: 'Title must be between 1 and 100 characters' });
  }
  if (trimmedAuthor.length < 2 || trimmedAuthor.length > 60) {
    return res.status(400).json({ error: 'Author name must be between 2 and 60 characters' });
  }
  if (trimmedGenre.length < 3 || trimmedGenre.length > 30) {
    return res.status(400).json({ error: 'Genre must be between 3 and 30 characters' });
  }

  // 5) Validate year (should be a reasonable number, e.g., between 1000 and current year)
  const currentYear = new Date().getFullYear();
  if (year < 1000 || year > currentYear + 5) {
    return res.status(400).json({ error: `Year must be between 1000 and ${currentYear + 5}` });
  }

  // 6) Validate genre against allowed list
  if (!allowedGenres.includes(trimmedGenre)) {
    return res.status(400).json({
      error: `Genre must be one of: ${allowedGenres.join(', ')}`
    });
  }

  // 7) If all checks pass, replace req.body with sanitised values
  req.body = {
    title: trimmedTitle,
    author: trimmedAuthor,
    genre: trimmedGenre,
    year: year   // year is already a number
  };

  // Pass control to the next middleware (the controller)
  next();
};

module.exports = validateBookInput;