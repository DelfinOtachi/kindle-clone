// src/components/NewNoteworthy.js
import React from "react";

const newNoteworthy = [
  "New Kindle Book 1",
  "New Kindle Book 2",
  "New Kindle Book 3",
  "New Kindle Book 4",
  "New Kindle Book 5"
];

const NewNoteworthy = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">New & Noteworthy Kindle Books</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {newNoteworthy.map((book, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{book}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewNoteworthy;
