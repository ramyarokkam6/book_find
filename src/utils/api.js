export async function fetchBooks(query, page = 1) {
  const response = await fetch(
    `https://openlibrary.org/search.json?title=${encodeURIComponent(query)}&page=${page}`
  );
  if (!response.ok) {
    throw new Error("Failed to fetch books");
  }
  const data = await response.json();
  return {
    books: data.docs,
    numFound: data.numFound, // total results
  };
}
