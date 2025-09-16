import React from "react";
import BookCard from "./BookCard";

export default function BookList({ books }) {
  if (!books.length) {
    return <p className="empty-state">No books found. Try a different search.</p>;
  }

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.key} book={book} />
      ))}
    </div>
  );
}
