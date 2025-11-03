// src/components/KindleUnlimited.js
import React from "react";

const kindleUnlimited = [
  "Kindle Unlimited Book 1",
  "Kindle Unlimited Book 2",
  "Kindle Unlimited Book 3",
  "Kindle Unlimited Book 4",
  "Kindle Unlimited Book 5"
];

const KindleUnlimited = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">Featured in Kindle Unlimited</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {kindleUnlimited.map((book, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{book}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default KindleUnlimited;
