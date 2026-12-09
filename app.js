const express = require('express');
const cors = require('cors');
const db = require('./db');

const app = express();

// Middleware
app.use(cors({ origin: 'http://localhost:5173' }));
app.use(express.json());

// Validate book details
function validateBook(book) {
    const bookId = Number(book.bookId);

    return (
        Number.isSafeInteger(bookId) &&
        bookId > 0 &&
        typeof book.title === 'string' &&
        book.title.trim() !== '' &&
        typeof book.author === 'string' &&
        book.author.trim() !== '' &&
        typeof book.category === 'string' &&
        book.category.trim() !== '' &&
        ['Available', 'Issued'].includes(book.status)
    );
}

// Convert database row into frontend-friendly object
function formatBook(book) {
    return {
        bookId: book.bookId,
        title: book.title,
        author: book.author,
        category: book.category,
        status: book.status
    };
}

// 1. GET - Retrieve all books
app.get('/api/books', async (req, res, next) => {
    try {
        const [rows] = await db.execute(
            `SELECT book_id AS bookId, title, author, category, status
             FROM books ORDER BY book_id`
        );

        res.json(rows.map(formatBook));
    } catch (error) {
        next(error);
    }
});

// 2. POST - Add a new book
app.post('/api/books', async (req, res, next) => {
    try {
        const book = req.body || {};

        if (!validateBook(book)) {
            return res.status(400).json({
                message: 'Invalid book details'
            });
        }

        const bookId = Number(book.bookId);

        await db.execute(
            `INSERT INTO books
             (book_id, title, author, category, status)
             VALUES (?, ?, ?, ?, ?)`,
            [
                bookId,
                book.title.trim(),
                book.author.trim(),
                book.category.trim(),
                book.status
            ]
        );

        res.status(201).json({
            message: 'Book added successfully',
            book: {
                bookId,
                title: book.title.trim(),
                author: book.author.trim(),
                category: book.category.trim(),
                status: book.status
            }
        });

    } catch (error) {
        next(error);
    }
});

// 3. PUT - Update an existing book
app.put('/api/books/:id', async (req, res, next) => {
    try {
        const bookId = Number(req.params.id);
        const book = req.body || {};

        if (!Number.isSafeInteger(bookId) || bookId <= 0) {
            return res.status(400).json({
                message: 'Invalid Book ID'
            });
        }

        if (
            typeof book.title !== 'string' ||
            !book.title.trim() ||
            typeof book.author !== 'string' ||
            !book.author.trim() ||
            typeof book.category !== 'string' ||
            !book.category.trim() ||
            !['Available', 'Issued'].includes(book.status)
        ) {
            return res.status(400).json({
                message: 'Invalid book details'
            });
        }

        const [result] = await db.execute(
            `UPDATE books
             SET title = ?, author = ?, category = ?, status = ?
             WHERE book_id = ?`,
            [
                book.title.trim(),
                book.author.trim(),
                book.category.trim(),
                book.status,
                bookId
            ]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json({
            message: 'Book updated successfully',
            book: {
                bookId,
                title: book.title.trim(),
                author: book.author.trim(),
                category: book.category.trim(),
                status: book.status
            }
        });

    } catch (error) {
        next(error);
    }
});

// 4. DELETE - Delete a book
app.delete('/api/books/:id', async (req, res, next) => {
    try {
        const bookId = Number(req.params.id);

        if (!Number.isSafeInteger(bookId) || bookId <= 0) {
            return res.status(400).json({
                message: 'Invalid Book ID'
            });
        }

        const [result] = await db.execute(
            'DELETE FROM books WHERE book_id = ?',
            [bookId]
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: 'Book not found'
            });
        }

        res.json({
            message: 'Book deleted successfully'
        });

    } catch (error) {
        next(error);
    }
});

// 5. GET - Search books by title
app.get('/api/books/search', async (req, res, next) => {
    try {
        const title = req.query.title;

        if (typeof title !== 'string' || !title.trim()) {
            return res.status(400).json({
                message: 'Please provide a book title to search'
            });
        }

        const [rows] = await db.execute(
            `SELECT book_id AS bookId, title, author, category, status
             FROM books
             WHERE title LIKE ?
             ORDER BY book_id`,
            [`%${title.trim()}%`]
        );

        res.json(rows.map(formatBook));

    } catch (error) {
        next(error);
    }
});

// 6. GET - Book statistics
app.get('/api/books/stats', async (req, res, next) => {
    try {
        const [rows] = await db.execute(
            `SELECT
                COUNT(*) AS totalBooks,
                SUM(status = 'Available') AS availableBooks,
                SUM(status = 'Issued') AS issuedBooks
             FROM books`
        );

        const stats = rows[0];

        res.json({
            totalBooks: Number(stats.totalBooks),
            availableBooks: Number(stats.availableBooks || 0),
            issuedBooks: Number(stats.issuedBooks || 0)
        });

    } catch (error) {
        next(error);
    }
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err);

    if (err.code === 'ER_DUP_ENTRY') {
        return res.status(409).json({
            message: 'Book ID already exists'
        });
    }

    res.status(500).json({
        message: 'Internal server error'
    });
});

// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Library Backend running at http://localhost:${PORT}`);
});