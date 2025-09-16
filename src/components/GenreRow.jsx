import React, { useEffect, useState } from "react";

export default function GenreRow({ genre }) {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    async function fetchBooks() {
      try {
        const res = await fetch(
          `https://openlibrary.org/subjects/${genre}.json?limit=20`
        );
        const data = await res.json();
        setBooks(data.works || []);
      } catch (error) {
        console.error("Error fetching books:", error);
      }
    }
    fetchBooks();
  }, [genre]);

  return (
    <div className="genre-row">
      <h2 className="genre-title">{genre.toUpperCase()}</h2>
      <div className="book-carousel">
        {books.map((book) => (
          <div key={book.key} className="book-item">
            <img
              src={
                book.cover_id
                  ? `https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`
                  : "https://via.placeholder.com/150x200?text=No+Cover"
              }
              alt={book.title}
              className="book-poster"
            />
            <p className="book-name">{book.title}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
