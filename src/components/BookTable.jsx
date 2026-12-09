function BookTable({ books, onEdit, onDelete }) {

    return (

        <div className="table-card" id="books">

            <div className="table-heading">

                <div>
                    <h2>Library Books</h2>
                    <p>Manage all registered books</p>
                </div>

                <span className="book-count">
                    {books.length} Books
                </span>

            </div>

            <div className="table-responsive">

                <table>

                    <thead>

                        <tr>
                            <th>Book ID</th>
                            <th>Book Title</th>
                            <th>Author</th>
                            <th>Category</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>

                    </thead>

                    <tbody>

                        {books.length > 0 ? (

                            books.map((book) => (

                                <tr key={book.bookId}>

                                    <td>#{book.bookId}</td>

                                    <td className="book-title">
                                        {book.title}
                                    </td>

                                    <td>{book.author}</td>

                                    <td>{book.category}</td>

                                    <td>

                                        <span className={
                                            book.status === "Available"
                                                ? "status available"
                                                : "status issued"
                                        }>

                                            {book.status}

                                        </span>

                                    </td>

                                    <td>

                                        <div className="action-buttons">

                                            <button
                                                className="edit-btn"
                                                onClick={() => onEdit(book)}
                                            >
                                                Edit
                                            </button>

                                            <button
                                                className="delete-btn"
                                                onClick={() => onDelete(book.bookId)}
                                            >
                                                Delete
                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            ))

                        ) : (

                            <tr>
                                <td colSpan="6" className="empty-message">
                                    No books found.
                                </td>
                            </tr>

                        )}

                    </tbody>

                </table>

            </div>

        </div>

    );

}

export default BookTable;