// pages/BookDetails.jsx
import React from 'react';
import { useParams } from 'react-router-dom';

const dummyBooks = [
  {
    id: '1',
    title: 'Sample Book Title',
    author: 'John Doe',
    image: '/images/sample-book.jpg',
    description: 'This is a sample book description that mimics the Kindle product page.',
    rating: 4.5,
    price: '$4.99'
  },
  // add more dummy books here
];

const BookDetails = () => {
  const { id } = useParams();
  const book = dummyBooks.find((b) => b.id === id);

  if (!book) return <p className="p-4">Book not found</p>;

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="flex flex-col md:flex-row gap-8">
        <img src={book.image} alt={book.title} className="w-64 h-auto rounded" />
        <div>
          <h1 className="text-3xl font-light text-gray-900">{book.title}</h1>
          <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
          <p className="text-lg font-semibold text-green-700 mt-4">{book.price}</p>
          <p className="mt-6 text-gray-700">{book.description}</p>
        </div>
      </div>
    </div>
  );
};

export default BookDetails;
