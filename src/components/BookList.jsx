import BookCard from "./BookCard";

export default function BookList({ books, onSelect }) {
  return (
    <div className="book-list">
      {books.map((book, index) => (
        <BookCard key={index} book={book} onSelect={onSelect} />
      ))}
    </div>
  );
}
