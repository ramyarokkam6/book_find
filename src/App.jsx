import React, { useState } from "react";
import { fetchBooks } from "./utils/api";
import SearchBar from "./components/SearchBar";
import BookList from "./components/BookList";
import Pagination from "./components/Pagination";
import GenreRow from "./components/GenreRow"; 

const GENRES = ["fiction", "science", "history", "self-help", "programming"];

export default function App() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [totalResults, setTotalResults] = useState(0);

  async function handleSearch(searchQuery, newPage = 1) {
    try {
      setLoading(true);
      setError("");
      setQuery(searchQuery);
      setPage(newPage);
      const { books: results, numFound } = await fetchBooks(searchQuery, newPage);
      setBooks(results);
      setTotalResults(numFound);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app-container">
      <h1 className="app-title">📚 Book Finder</h1>
      <SearchBar onSearch={(q) => handleSearch(q, 1)} />

      {loading && <p className="loading-text">Searching books...</p>}
      {error && <p className="error-text">{error}</p>}

      {/* Show genres when no search query */}
      {!query && !loading && (
        <div className="genre-section">
          {GENRES.map((genre) => (
            <GenreRow key={genre} genre={genre} />
          ))}
        </div>
      )}

      {/* Show search results when query exists */}
      {query && !loading && !error && <BookList books={books} />}
      {query && !loading && books.length > 0 && (
        <Pagination
          page={page}
          totalResults={totalResults}
          onPrev={() => handleSearch(query, page - 1)}
          onNext={() => handleSearch(query, page + 1)}
        />
      )}
    </div>
  );
}
