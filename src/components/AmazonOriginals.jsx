// src/components/AmazonOriginals.js
import React from "react";

const amazonOriginals = [
  "Amazon Original Book 1",
  "Amazon Original Book 2",
  "Amazon Original Book 3",
  "Amazon Original Book 4",
  "Amazon Original Book 5"
];

const AmazonOriginals = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Best Sellers in Amazon Original Books</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {amazonOriginals.map((book, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{book}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default AmazonOriginals;
