export default function BookModal({ book, onClose }) {
  const coverId = book.cover_i;
  const imageUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-L.jpg`
    : "https://via.placeholder.com/300";

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ✖
        </button>
        <img src={imageUrl} alt={book.title} />
        <h2>{book.title}</h2>
        <p>
          <strong>Author:</strong> {book.author_name?.join(", ") || "Unknown"}
        </p>
        <p>
          <strong>First Published:</strong> {book.first_publish_year || "N/A"}
        </p>
        <p>
          <strong>Publisher:</strong> {book.publisher?.join(", ") || "N/A"}
        </p>
        <p>
          <strong>Language:</strong> {book.language?.join(", ") || "N/A"}
        </p>
      </div>
    </div>
  );
}
