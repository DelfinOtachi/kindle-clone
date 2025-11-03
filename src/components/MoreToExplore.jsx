// src/components/MoreToExplore.js
import React from "react";

const categories = [
  "Arts & Photography",
  "Biographies & Memoirs",
  "Business & Money",
  "Children's Books",
  "Comics, Manga & Graphic Novels",
  "Computers & Technology",
  "Cookbooks, Food & Wine",
  "Crafts, Hobbies & Home",
  "Education & Teaching",
  "Engineering & Transportation",
  "Foreign Languages",
  "Health, Fitness & Dieting",
  "History",
  "Humor & Entertainment",
  "Law",
  "LGBTQIA+ Books",
  "Literature & Fiction",
  "Medical Books",
  "Mystery, Thriller & Suspense",
  "Nonfiction",
  "Parenting & Relationships",
  "Politics & Social Sciences",
  "Reference",
  "Religion & Spirituality",
  "Romance",
  "Science & Math",
  "Science Fiction & Fantasy",
  "Self-Help"
];

const MoreToExplore = () => {
  return (
    <section className="py-8">
      <h2 className="text-2xl font-semibold text-gray-900 mb-4">More to Explore</h2>
      <div className="flex space-x-6 overflow-x-auto">
        {categories.map((category, index) => (
          <div key={index} className="flex-shrink-0">
            <div className="w-40 h-60 bg-gray-200 rounded-md mb-2"></div>
            <p className="text-sm text-gray-700">{category}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default MoreToExplore;
