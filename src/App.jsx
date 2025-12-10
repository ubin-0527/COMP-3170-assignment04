import { useState } from "react";

function App() {
    const [booksList, setBooksList] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedBookIndex, setSelectedBookIndex] = useState(null);

    const handleAddClick = () => {
        setIsModalOpen(true);
    };

    const handleModalClose = () => {
        setIsModalOpen(false);
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const newBook = {
            title: formData.get("title"),
            author: formData.get("author"),
            publisher: formData.get("publisher"),
            publicationYear: formData.get("publicationYear"),
            language: formData.get("language"),
            pages: formData.get("pages"),
            image: formData.get("imageUrl") || "https://via.placeholder.com/200x300?text=No+Cover",
            url: "#"
        };
        setBooksList([...booksList, newBook]);
        setIsModalOpen(false);
        e.target.reset();
    };

    const handleBookClick = (index) => {
        if (selectedBookIndex === index) {
            setSelectedBookIndex(null);
        } else {
            setSelectedBookIndex(index);
        }
    };

    const handleEditClick = () => {
        // Edit functionality to be implemented
    };

    const handleRemoveClick = () => {
        if (selectedBookIndex !== null) {
            setBooksList(booksList.filter((_, i) => i !== selectedBookIndex));
            setSelectedBookIndex(null);
        }
    };

    return (
        <div className="catalog">
            <div className="button-container">
                <Add text="+ Add New" onClick={handleAddClick}></Add>
                <button className="edit-button" onClick={handleEditClick}>
                    Edit
                </button>
                <button className="remove-button-action" onClick={handleRemoveClick}>
                    Remove
                </button>
            </div>
            <div className="bookList">
                {booksList.length === 0 ? (
                    <div className="empty-state">
                        <p>No books added yet.</p>
                    </div>
                ) : (
                    booksList.map((book, index) => (
                        <Book
                            key={index}
                            index={index}
                            cover={book.image}
                            author={book.title}
                            link={book.url}
                            isSelected={selectedBookIndex === index}
                            onClick={handleBookClick}
                        />
                    ))
                )}
            </div>
            {isModalOpen && (
                <Modal onClose={handleModalClose} onSubmit={handleFormSubmit} />
            )}
        </div>
    );
}

function Book(props) {
    const handleContainerClick = () => {
        props.onClick(props.index);
    };

    return (
        <div
            className={`book-container ${props.isSelected ? "selected" : ""}`}
            onClick={handleContainerClick}
        >
            <a>
                <img src={props.cover} alt={`${props.author}'s book cover`} />
            </a>
            <p>{props.author}</p>
        </div>
    );
}

function Add(props) {
    return (
        <button className="add-button" onClick={props.onClick}>
            {props.text}
        </button>
    );
}

function Modal(props) {
    return (
        <div className="modal-overlay" onClick={props.onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Add New Book</h2>
                    <button className="modal-close" onClick={props.onClose}>
                        ×
                    </button>
                </div>
                <form onSubmit={props.onSubmit}>
                    <div className="form-group">
                        <label htmlFor="title">Title:</label>
                        <input type="text" id="title" name="title" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="imageUrl">Image URL:</label>
                        <input type="url" id="imageUrl" name="imageUrl" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="author">Author:</label>
                        <input type="text" id="author" name="author" required />
                    </div>
                    <div className="form-group">
                        <label htmlFor="publisher">Publisher:</label>
                        <input
                            type="text"
                            id="publisher"
                            name="publisher"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="publicationYear">Publication Year:</label>
                        <input
                            type="number"
                            id="publicationYear"
                            name="publicationYear"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="language">Language:</label>
                        <input
                            type="text"
                            id="language"
                            name="language"
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label htmlFor="pages">Pages:</label>
                        <input
                            type="number"
                            id="pages"
                            name="pages"
                            required
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="submit-button">
                            Submit
                        </button>
                        <button
                            type="button"
                            className="cancel-button"
                            onClick={props.onClose}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default App;
