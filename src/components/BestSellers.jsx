// src/components/BestSellers.js
import React from "react";

const bestSellers = [
  "Book 1",
  "Book 2",
  "Book 3",
  "Book 4",
  "Book 5"
];

const BestSellers = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Best Sellers</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {bestSellers.map((book, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{book}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default BestSellers;
