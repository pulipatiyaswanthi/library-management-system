function Sidebar({ activePage, setActivePage }) {

    const menuItems = [
        "Dashboard",
        "Add Book",
        "All Books"
    ];

    return (

        <aside className="sidebar">

            <div className="logo">
                <h2>📚 BookNest</h2>
            </div>

            <nav>

                {menuItems.map(item => (

                    <button
                        key={item}
                        className={`sidebar-link ${
                            activePage === item ? "active" : ""
                        }`}
                        onClick={() => setActivePage(item)}
                    >

                        {item === "Dashboard" && "📊"}

                        {item === "Add Book" && "➕"}

                        {item === "All Books" && "📚"}

                        <span>{item}</span>

                    </button>

                ))}

            </nav>

        </aside>

    );

}

export default Sidebar;