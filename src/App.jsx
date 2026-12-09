import { useEffect, useState } from "react";

import Sidebar from "./components/sidebar";
import Statistics from "./components/statistics";
import BookForm from "./components/BookForm";
import SearchBar from "./components/SearchBar";
import BookTable from "./components/BookTable";

import "./App.css";

const API_URL = "http://localhost:3000/api/books";

function App() {

    const [books, setBooks] = useState([]);

    const [searchTerm, setSearchTerm] = useState("");

    const [editingBook, setEditingBook] = useState(null);

    const [activePage, setActivePage] = useState("Dashboard");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // Fetch books from MySQL through backend

    async function fetchBooks() {

        try {

            setLoading(true);

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Unable to fetch books");
            }

            const data = await response.json();

            setBooks(data);

            setError("");

        } catch (err) {

            console.error(err);

            setError("Unable to connect to the backend.");

        } finally {

            setLoading(false);

        }

    }

    useEffect(() => {

        fetchBooks();

    }, []);

    // Add Book

    async function addBook(newBook) {

        try {

            const response = await fetch(API_URL, {

                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(newBook)

            });

            const data = await response.json();

            if (!response.ok) {

                alert(data.message || "Unable to add book");

                return false;

            }

            alert("Book added successfully!");

            await fetchBooks();

            setActivePage("All Books");

            return true;

        } catch (err) {

            console.error(err);

            alert("Backend connection failed!");

            return false;

        }

    }

    // Edit Book

    function editBook(book) {

        setEditingBook(book);

        setActivePage("Add Book");

    }

    // Update Book

    async function updateBook(updatedBook) {

        try {

            const response = await fetch(
                `${API_URL}/${updatedBook.bookId}`,
                {

                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify(updatedBook)

                }
            );

            const data = await response.json();

            if (!response.ok) {

                alert(data.message || "Unable to update book");

                return false;

            }

            alert("Book updated successfully!");

            setEditingBook(null);

            await fetchBooks();

            setActivePage("All Books");

            return true;

        } catch (err) {

            console.error(err);

            alert("Backend connection failed!");

            return false;

        }

    }

    // Delete Book

    async function deleteBook(id) {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this book?"
        );

        if (!confirmDelete) return;

        try {

            const response = await fetch(
                `${API_URL}/${id}`,
                {
                    method: "DELETE"
                }
            );

            const data = await response.json();

            if (!response.ok) {

                alert(data.message || "Unable to delete book");

                return;

            }

            alert("Book deleted successfully!");

            await fetchBooks();

        } catch (err) {

            console.error(err);

            alert("Backend connection failed!");

        }

    }

    // Search Books

    const filteredBooks = books.filter(book =>
        book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Dashboard content

    const dashboardContent = (

        <>

            <div className="welcome-section">

                <h2>Overview</h2>

                <p>
                    Here's what's happening in your library today.
                </p>

            </div>

            <Statistics books={books} />

            <div className="books-section">

                <div className="books-header">

                    <div>
                        <h2>Recently Added Books</h2>
                        <p>Your latest library additions</p>
                    </div>

                </div>

                <BookTable
                    books={[...books].slice(-5).reverse()}
                    onEdit={editBook}
                    onDelete={deleteBook}
                />

            </div>

        </>

    );

    // Add Book page

    const addBookContent = (

        <>

            <div className="welcome-section">

                <h2>{editingBook ? "Edit Book" : "Add New Book"}</h2>

                <p>
                    {editingBook
                        ? "Update the existing book details."
                        : "Enter the details to add a new book to your library."}
                </p>

            </div>

            <BookForm
                onAddBook={addBook}
                editingBook={editingBook}
                onUpdateBook={updateBook}
                onCancelEdit={() => setEditingBook(null)}
            />

        </>

    );

    // All Books page

    const allBooksContent = (

        <>

            <div className="books-section">

                <div className="books-header">

                    <div>

                        <h2>All Books</h2>

                        <p>
                            View and manage your complete library collection.
                        </p>

                    </div>

                    <SearchBar
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                    />

                </div>

                <BookTable
                    books={filteredBooks}
                    onEdit={editBook}
                    onDelete={deleteBook}
                />

            </div>

        </>

    );

    return (

        <div className="app-container">

            <Sidebar
                activePage={activePage}
                setActivePage={(page) => {
                    setEditingBook(null);
                    setSearchTerm("");
                    setActivePage(page);
                }}
            />

            <main className="main-content">

                <header className="top-header">


                    <div className="profile">

                        <span>👤</span>

                        <div>

                            <h4>Admin</h4>

                            <small>Administrator</small>

                        </div>

                    </div>

                </header>

                <section className="dashboard-section">

                    {loading ? (

                        <h3>Loading books...</h3>

                    ) : error ? (

                        <h3>{error}</h3>

                    ) : (

                        <>
                            {activePage === "Dashboard" && dashboardContent}

                            {activePage === "Add Book" && addBookContent}

                            {activePage === "All Books" && allBooksContent}
                        </>

                    )}

                </section>

                <footer>
                    © 2026 BookNest Library Management System
                </footer>

            </main>

        </div>

    );

}

export default App;