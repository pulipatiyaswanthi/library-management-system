CREATE DATABASE IF NOT EXISTS librarydb;

USE librarydb;

CREATE TABLE IF NOT EXISTS books (
    book_id INT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    author VARCHAR(100) NOT NULL,
    category VARCHAR(100) NOT NULL,
    status ENUM('Available', 'Issued') NOT NULL
);

INSERT IGNORE INTO books
(book_id, title, author, category, status)
VALUES
(101, 'Python Programming', 'John Smith', 'Programming', 'Available'),
(102, 'Artificial Intelligence', 'David Miller', 'AI', 'Issued'),
(103, 'Data Science Fundamentals', 'Robert Brown', 'Data Science', 'Available'),
(104, 'Database Management', 'James Wilson', 'Database', 'Issued'),
(105, 'Machine Learning', 'Andrew Ng', 'Artificial Intelligence', 'Available');

SELECT * FROM books;