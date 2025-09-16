import React, { useState } from "react";

const fakeReviews = [
  { user: "Alex", text: "Loved this book! Very informative." },
  { user: "Jamie", text: "A good read, but a bit lengthy." },
  { user: "Taylor", text: "Amazing writing style and characters." },
];

export default function BookCard({ book }) {
  const [showReviews, setShowReviews] = useState(false);

  const coverUrl = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="book-card">
      <img src={coverUrl} alt={book.title} className="book-cover" />
      <h3>{book.title}</h3>
      <p>
        <strong>Author:</strong>{" "}
        {book.author_name ? book.author_name.join(", ") : "Unknown"}
      </p>
      <p>
        <strong>First Published:</strong> {book.first_publish_year || "N/A"}
      </p>

      {/* Show/Hide Reviews */}
      <button className="review-btn" onClick={() => setShowReviews(!showReviews)}>
        {showReviews ? "Hide Reviews" : "Show Reviews"}
      </button>

      {showReviews && (
        <div className="reviews">
          {fakeReviews.map((review, index) => (
            <div key={index} className="review">
              <strong>{review.user}:</strong> {review.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
