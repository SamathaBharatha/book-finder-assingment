import { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import BookModal from "./components/BookModal";
import Pagination from "./components/Pagination";
import "./index.css";

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [selectedBook, setSelectedBook] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  const booksPerPage = 10;

  // Add/remove 'dark' class on <body> for full-screen dark mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark");
    } else {
      document.body.classList.remove("dark");
    }
  }, [darkMode]);

  const searchBooks = async (searchQuery, pageNum = 1) => {
    if (!searchQuery.trim()) {
      setError("Please enter the book name.");
      setBooks([]);
      return;
    }
    setError("");
    setLoading(true);
    setBooks([]);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${encodeURIComponent(
          searchQuery
        )}&page=${pageNum}`
      );
      const data = await res.json();
      if (data.docs.length === 0) {
        setError("No books found.");
      } else {
        setBooks(data.docs);
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchQuery) => {
    setQuery(searchQuery);
    setPage(1);
    searchBooks(searchQuery, 1);
  };

  const handlePageChange = (newPage) => {
    setPage(newPage);
    searchBooks(query, newPage);
  };

  const toggleDarkMode = () => setDarkMode(!darkMode);

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <header className="header">
        <h1>📚Find Your Next Read</h1>
        <button className="mode-toggle" onClick={toggleDarkMode}>
          {darkMode ? "☀ Light Mode" : "🌙 Dark Mode"}
        </button>
      </header>

      <SearchBar onSearch={handleSearch} />

      {loading && <p className="status">Loading...</p>}
      {error && <p className="status error">{error}</p>}

      <BookList books={books} onSelect={setSelectedBook} />

      {books.length > 0 && (
        <Pagination page={page} onPageChange={handlePageChange} />
      )}

      {selectedBook && (
        <BookModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}
