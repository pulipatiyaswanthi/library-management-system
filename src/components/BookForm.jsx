import { useEffect, useState } from "react";

function BookForm({ onAddBook, editingBook, onUpdateBook, onCancelEdit }) {

    const initialForm = {
        bookId: "",
        title: "",
        author: "",
        category: "",
        status: "Available"
    };

    const [formData, setFormData] = useState(initialForm);
    const [errors, setErrors] = useState({});

    useEffect(() => {

        if (editingBook) {
            setFormData({
                ...editingBook,
                bookId: String(editingBook.bookId)
            });
        } else {
            setFormData(initialForm);
        }

        setErrors({});

    }, [editingBook]);

    // Handle input changes
    function handleChange(e) {

        const { name, value } = e.target;

        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        setErrors(prev => ({
            ...prev,
            [name]: ""
        }));

    }

    // Validate form
    function validateForm() {

        const newErrors = {};

        if (!editingBook) {

            const id = Number(formData.bookId);

            if (
                !formData.bookId ||
                !Number.isSafeInteger(id) ||
                id <= 0
            ) {
                newErrors.bookId = "Enter a valid positive Book ID";
            }

        }

        if (!formData.title.trim()) {
            newErrors.title = "Book title is required";
        }

        if (!formData.author.trim()) {
            newErrors.author = "Author name is required";
        }

        if (!formData.category.trim()) {
            newErrors.category = "Please select a category";
        }

        if (!["Available", "Issued"].includes(formData.status)) {
            newErrors.status = "Select a valid availability status";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;

    }

    // Submit form
    async function handleSubmit(e) {

        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const cleanedData = {
            ...formData,
            bookId: Number(formData.bookId),
            title: formData.title.trim(),
            author: formData.author.trim(),
            category: formData.category.trim()
        };

        let success;

        if (editingBook) {

            success = await onUpdateBook(cleanedData);

        } else {

            success = await onAddBook(cleanedData);

        }

        if (success) {

            setFormData(initialForm);
            setErrors({});

        }

    }

    // Cancel editing
    function handleCancel() {

        setFormData(initialForm);
        setErrors({});
        onCancelEdit();

    }

    return (

        <div className="form-card" id="add-book">

            <div className="section-heading">

                <div>
                    <h2>{editingBook ? "Update Book" : "Add New Book"}</h2>

                    <p>
                        {editingBook
                            ? "Update the book information"
                            : "Enter the details to register a new book"}
                    </p>
                </div>

                <span className="form-icon">📖</span>

            </div>

            <form onSubmit={handleSubmit}>

                <div className="form-grid">

                    <div className="form-group">

                        <label>Book ID</label>

                        <input
                            type="number"
                            name="bookId"
                            placeholder="Enter book ID"
                            value={formData.bookId}
                            onChange={handleChange}
                            disabled={!!editingBook}
                        />

                        {errors.bookId && (
                            <small className="error-text">{errors.bookId}</small>
                        )}

                    </div>

                    <div className="form-group">

                        <label>Book Title</label>

                        <input
                            type="text"
                            name="title"
                            placeholder="Enter book title"
                            value={formData.title}
                            onChange={handleChange}
                        />

                        {errors.title && (
                            <small className="error-text">{errors.title}</small>
                        )}

                    </div>

                    <div className="form-group">

                        <label>Author</label>

                        <input
                            type="text"
                            name="author"
                            placeholder="Enter author name"
                            value={formData.author}
                            onChange={handleChange}
                        />

                        {errors.author && (
                            <small className="error-text">{errors.author}</small>
                        )}

                    </div>

                    <div className="form-group">

                        <label>Category</label>

                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                        >

                            <option value="">Select Category</option>
                            <option value="Programming">Programming</option>
                            <option value="Artificial Intelligence">Artificial Intelligence</option>
                            <option value="Data Science">Data Science</option>
                            <option value="Database">Database</option>
                            <option value="Science">Science</option>
                            <option value="Fiction">Fiction</option>
                            <option value="Other">Other</option>

                        </select>

                        {errors.category && (
                            <small className="error-text">{errors.category}</small>
                        )}

                    </div>

                    <div className="form-group">

                        <label>Availability Status</label>

                        <select
                            name="status"
                            value={formData.status}
                            onChange={handleChange}
                        >

                            <option value="Available">Available</option>
                            <option value="Issued">Issued</option>

                        </select>

                    </div>

                </div>

                <div className="form-buttons">

                    <button type="submit" className="primary-btn">

                        {editingBook ? "Update Book" : "+ Add Book"}

                    </button>

                    {editingBook && (

                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={handleCancel}
                        >
                            Cancel
                        </button>

                    )}

                </div>

            </form>

        </div>

    );

}

export default BookForm;