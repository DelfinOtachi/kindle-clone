// src/components/Header.js
import React from 'react';
import { FaSearch, FaCartPlus } from 'react-icons/fa'; // For search and cart icons

const Header = () => {
  return (
    <header className="bg-gray-900 text-white">
      <div className="flex justify-between items-center p-4">
        {/* Deliver to Kenya & Kindle Store */}
        <div className="flex space-x-4">
          <div className="text-sm">Deliver to <strong>Kenya</strong></div>
          <div className="text-sm font-bold">Kindle Store</div>
        </div>

        {/* Search bar */}
        <div className="flex items-center space-x-4">
          <input
            type="text"
            placeholder="Search Amazon"
            className="p-2 rounded-md w-64"
          />
          <FaSearch className="text-white text-xl" />
        </div>

        {/* Account & Cart */}
        <div className="flex space-x-6">
          <div className="text-sm">
            <span className="font-semibold">Hello, sign in</span>
            <div>Account & Lists</div>
          </div>
          <div className="text-sm">Returns & Orders</div>
          <div className="flex items-center space-x-1">
            <span className="text-xl">0</span>
            <FaCartPlus className="text-white text-xl" />
            <span>Cart</span>
          </div>
        </div>
      </div>

      {/* Bottom Navbar with Links */}
      <div className="bg-gray-800 p-2">
        <div className="flex justify-around text-sm text-gray-300">
          <div>All</div>
          <div>Today's Deals</div>
          <div>Registry</div>
          <div>Prime Video</div>
          <div>Gift Cards</div>
          <div>Customer Service</div>
          <div>Sell</div>
          <div>Disability Customer Support</div>
          <div>Kindle Books</div>
          <div>Categories</div>
          <div>New & Trending</div>
          <div>Deals & Rewards</div>
          <div>Best Sellers & More</div>
          <div>Memberships</div>
          <div>Communities</div>
          <div>More</div>
          <div>Your Books</div>
        </div>
      </div>
    </header>
  );
};

export default Header;
