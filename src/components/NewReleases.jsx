// src/components/NewReleases.js
import React from "react";

const newReleases = [
  "New Book 1",
  "New Book 2",
  "New Book 3",
  "New Book 4",
  "New Book 5"
];

const NewReleases = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">New Releases</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {newReleases.map((book, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{book}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewReleases;
