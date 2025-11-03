// src/components/Footer.js
import React from "react";

const Footer = () => {
  return (
    <footer className="bg-gray-100 text-sm text-gray-700 mt-8 border-t">
      <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <h4 className="font-semibold mb-2">Get to Know Us</h4>
          <ul className="space-y-1">
            <li>Careers</li>
            <li>Blog</li>
            <li>About Amazon</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Make Money with Us</h4>
          <ul className="space-y-1">
            <li>Sell products on Amazon</li>
            <li>Advertise Your Products</li>
            <li>Become an Affiliate</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Amazon Payment Products</h4>
          <ul className="space-y-1">
            <li>Amazon Business Card</li>
            <li>Shop with Points</li>
            <li>Reload Your Balance</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-2">Let Us Help You</h4>
          <ul className="space-y-1">
            <li>Your Account</li>
            <li>Shipping Rates</li>
            <li>Help</li>
          </ul>
        </div>
      </div>
      <div className="text-center py-4 border-t text-xs">
        © {new Date().getFullYear()} Amazon Clone. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
