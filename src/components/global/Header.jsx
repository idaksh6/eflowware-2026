import React from 'react';
import { Link } from 'react-router-dom';
import Logo from './Logo';

function Header() {
  return (
    <div className="flex items-center container mx-auto py-8">
      {/* Logo Section */}
      <div className="w-[20%]">
        <Logo />
      </div>

      {/* Navigation Menu */}
      <div className="w-[50%]">
        <nav>
          <ul className="flex justify-center space-x-8">
            <li>
              <Link to="/" className="text-lg font-semibold hover:text-blue-500">Product</Link>
            </li>
            <li>
              <Link to="/about" className="text-lg font-semibold hover:text-blue-500">Market</Link>
            </li>
            <li>
              <Link to="/services" className="text-lg font-semibold hover:text-blue-500">Resource</Link>
            </li>
            <li>
              <Link to="/contact" className="text-lg font-semibold hover:text-blue-500">Pricing</Link>
            </li>
            <li>
              <Link to="/contact" className="text-lg font-semibold hover:text-blue-500">The Company</Link>
            </li>
            <li>
              <Link to="/contact" className="text-lg font-semibold hover:text-blue-500">Terms & Policies</Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Sign In and Sign Up Buttons */}
      <div className="w-[30%] flex justify-end space-x-4">
        <Link to="/signup">
          <button className="bg-orange text-white px-4 py-2 rounded">Sign Up for Free</button>
        </Link>
      </div>
    </div>
  );
}

export default Header;
