export default function BookCard({ book, onSelect }) {
  const coverId = book.cover_i;
  const imageUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150";

  return (
    <div className="book-card" onClick={() => onSelect(book)}>
      <img src={imageUrl} alt={book.title} />
      <h3>{book.title}</h3>
      <p>Author: {book.author_name?.join(", ") || "Unknown"}</p>
      <p>Year: {book.first_publish_year || "N/A"}</p>
    </div>
  );
}
