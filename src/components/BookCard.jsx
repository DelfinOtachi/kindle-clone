// components/BookCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  return (
    <Link to={`/book/${book.id}`} className="block max-w-[200px] hover:shadow-lg">
      <img src={book.image} alt={book.title} className="w-full h-auto rounded" />
      <h3 className="mt-2 text-sm font-semibold">{book.title}</h3>
      <p className="text-xs text-gray-600">{book.author}</p>
    </Link>
  );
};

export default BookCard;
