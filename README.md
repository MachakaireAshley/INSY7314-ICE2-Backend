# INSY7314 ICE Task 2 – Books API

## 📡 All Routes / Endpoints Tested in Postman

### Base URL: `http://localhost:4000`

| # | Method | Endpoint | Description | Status Code |
|---|--------|----------|-------------|-------------|
| 1 | GET | `/` | Root route – API information | 200 OK |
| 2 | GET | `/health` | Health check | 200 OK |
| 3 | GET | `/api/books` | Get all books | 200 OK |
| 4 | GET | `/api/books/:id` | Get a single book by ID | 200 OK / 404 Not Found |
| 5 | POST | `/api/books` | Add a new book | 201 Created / 400 Bad Request |


---

## 📝 Sample Request Bodies Used to Add New Items to Temporary In-Memory

Below are **6 sample request bodies** used to add new books to the temporary in-memory store. Each was sent as a POST to `http://localhost:4000/api/books` with the header `Content-Type: application/json`. All received `201 Created` responses.

### Book 1: "1984"
```json
{
  "title": "1984",
  "author": "George Orwell",
  "genre": "Science Fiction",
  "year": 1949
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b3",
    "title": "1984",
    "author": "George Orwell",
    "genre": "Science Fiction",
    "year": 1949
  }
}
```

---

### Book 2: "The Catcher in the Rye"
```json
{
  "title": "The Catcher in the Rye",
  "author": "J.D. Salinger",
  "genre": "Fiction",
  "year": 1951
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b4",
    "title": "The Catcher in the Rye",
    "author": "J.D. Salinger",
    "genre": "Fiction",
    "year": 1951
  }
}
```

---

### Book 3: "Harry Potter and the Sorcerer's Stone"
```json
{
  "title": "Harry Potter and the Sorcerer's Stone",
  "author": "J.K. Rowling",
  "genre": "Fantasy",
  "year": 1997
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b5",
    "title": "Harry Potter and the Sorcerer's Stone",
    "author": "J.K. Rowling",
    "genre": "Fantasy",
    "year": 1997
  }
}
```

---

### Book 4: "The Da Vinci Code"
```json
{
  "title": "The Da Vinci Code",
  "author": "Dan Brown",
  "genre": "Mystery",
  "year": 2003
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b6",
    "title": "The Da Vinci Code",
    "author": "Dan Brown",
    "genre": "Mystery",
    "year": 2003
  }
}
```

---

### Book 5: "A Brief History of Time"
```json
{
  "title": "A Brief History of Time",
  "author": "Stephen Hawking",
  "genre": "Non-Fiction",
  "year": 1988
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b7",
    "title": "A Brief History of Time",
    "author": "Stephen Hawking",
    "genre": "Non-Fiction",
    "year": 1988
  }
}
```

---

### Book 6: "Pride and Prejudice" (Extra)
```json
{
  "title": "Pride and Prejudice",
  "author": "Jane Austen",
  "genre": "Classic",
  "year": 1813
}
```
**Response:**
```json
{
  "message": "Book created",
  "data": {
    "id": "b8",
    "title": "Pride and Prejudice",
    "author": "Jane Austen",
    "genre": "Classic",
    "year": 1813
  }
}
```

---

## ❌ Validation Error Test Cases

### 1. Missing Fields
**Request (missing "author"):**
```json
{
  "title": "Brave New World",
  "genre": "Fiction",
  "year": 1932
}
```
**Response:**
```json
{
  "error": "All fields (title, author, genre, year) are required"
}
```
**Status:** 400 Bad Request

---

### 2. Invalid Data Type (Year as String)
**Request:**
```json
{
  "title": "Dune",
  "author": "Frank Herbert",
  "genre": "Science Fiction",
  "year": "1965"
}
```
**Response:**
```json
{
  "error": "Year must be a number"
}
```
**Status:** 400 Bad Request

---

### 3. Invalid Genre (Not in Allowed List)
**Request:**
```json
{
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "genre": "Adventure",
  "year": 1937
}
```
**Response:**
```json
{
  "error": "Genre must be one of: Classic, Fiction, Non-Fiction, Science Fiction, Fantasy, Mystery, Biography"
}
```
**Status:** 400 Bad Request

---

### 4. Year Out of Range
**Request:**
```json
{
  "title": "The Odyssey",
  "author": "Homer",
  "genre": "Classic",
  "year": -500
}
```
**Response:**
```json
{
  "error": "Year must be between 1000 and 2026"
}
```
**Status:** 400 Bad Request

---

## 📸 Screenshots

Screenshots of all tested endpoints and validation checks are included in the submission document.

---
