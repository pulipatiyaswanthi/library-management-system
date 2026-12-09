function SearchBar({ searchTerm, setSearchTerm }) {

    return (

        <div className="search-container">

            <span>🔍</span>

            <input
                type="text"
                placeholder="Search books by title..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />

        </div>

    );

}

export default SearchBar;