// src/components/NavTabs.jsx
import React from 'react';

const tabs = [
  "Disability Customer Support",
  "Kindle Books",
  "Categories",
  "New & Trending",
  "Deals & Rewards",
  "Best Sellers & More",
  "Memberships",
  "Communities",
  "More",
  "Your Books"
];

const NavTabs = () => {
  return (
    <div className="bg-white px-6 py-3 border-b border-gray-200 overflow-x-auto">
      <div className="flex items-center space-x-6 text-sm font-medium text-gray-800">
        {/* "Books" with thinner and larger font */}
        <span className="text-2xl font-light text-gray-900 whitespace-nowrap">Books</span>

        {/* Vertical divider */}
        <span className="h-5 border-l border-gray-400"></span>

        {/* Nav tabs */}
        {tabs.map((tab, index) => (
          <button
            key={index}
            className="whitespace-nowrap hover:text-blue-600 transition-colors duration-200"
          >
            {tab}
          </button>
        ))}
      </div>
    </div>
  );
};

export default NavTabs;
