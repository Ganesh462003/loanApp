import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-900 to-blue-700 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <img src="http://static.photos/finance/200x200/10" alt="Logo" className="h-10" />
          <span className="text-xl font-bold">RupeeLoan</span>
        </Link>
        
        <div className="hidden md:flex space-x-8 items-center">
          <Link to="/" className="hover:text-yellow-300 transition">Home</Link>
          <Link to="/personal-loans" className="hover:text-yellow-300 transition">Personal Loans</Link>
          <Link to="/home-loans" className="hover:text-yellow-300 transition">Home Loans</Link>
          <Link to="/business-loans" className="hover:text-yellow-300 transition">Business Loans</Link>
          <Link to="/about" className="hover:text-yellow-300 transition">About</Link>
          <Link to="/contact" className="hover:text-yellow-300 transition">Contact</Link>
          <Link to="/contact" className="bg-yellow-400 text-blue-900 px-4 py-2 rounded-full font-bold hover:bg-yellow-300 transition">
            Apply Now
          </Link>
        </div>
        
        <button className="md:hidden text-white focus:outline-none">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
          </svg>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;