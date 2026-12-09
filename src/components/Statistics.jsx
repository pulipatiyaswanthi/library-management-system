function Statistics({ books }) {

    const totalBooks = books.length;

    const availableBooks = books.filter(
        book => book.status === "Available"
    ).length;

    const issuedBooks = books.filter(
        book => book.status === "Issued"
    ).length;

    return (

        <div className="stats-container">

            <div className="stat-card total-card">

                <div>
                    <p>Total Books</p>
                    <h2>{totalBooks}</h2>
                    <small>Books in library</small>
                </div>

                <div className="stat-icon">📚</div>

            </div>

            <div className="stat-card available-card">

                <div>
                    <p>Available Books</p>
                    <h2>{availableBooks}</h2>
                    <small>Ready to borrow</small>
                </div>

                <div className="stat-icon">✓</div>

            </div>

            <div className="stat-card issued-card">

                <div>
                    <p>Issued Books</p>
                    <h2>{issuedBooks}</h2>
                    <small>Currently borrowed</small>
                </div>

                <div className="stat-icon">↗</div>

            </div>

        </div>

    );
}

export default Statistics;