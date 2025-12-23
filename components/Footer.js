import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4 text-yellow-300">RupeeLoan</h3>
          <p className="mb-4">Your trusted partner for all loan solutions in India.</p>
          <div className="flex space-x-4">
            <a href="#"><img src="http://static.photos/white/200x200/1" alt="Facebook" className="h-6" /></a>
            <a href="#"><img src="http://static.photos/white/200x200/2" alt="Twitter" className="h-6" /></a>
            <a href="#"><img src="http://static.photos/white/200x200/3" alt="Instagram" className="h-6" /></a>
          </div>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-yellow-300">Quick Links</h4>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-yellow-300 transition">Home</Link></li>
            <li><Link to="/personal-loans" className="hover:text-yellow-300 transition">Personal Loans</Link></li>
            <li><Link to="/home-loans" className="hover:text-yellow-300 transition">Home Loans</Link></li>
            <li><Link to="/business-loans" className="hover:text-yellow-300 transition">Business Loans</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-yellow-300">Company</h4>
          <ul className="space-y-2">
            <li><Link to="/about" className="hover:text-yellow-300 transition">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-yellow-300 transition">Contact Us</Link></li>
            <li><Link to="#" className="hover:text-yellow-300 transition">Privacy Policy</Link></li>
            <li><Link to="#" className="hover:text-yellow-300 transition">Terms & Conditions</Link></li>
          </ul>
        </div>
        
        <div>
          <h4 className="text-lg font-semibold mb-4 text-yellow-300">Contact Info</h4>
          <address className="not-italic">
            <p className="mb-2">123 Finance Street, Mumbai</p>
            <p className="mb-2">Maharashtra 400001</p>
            <p className="mb-2">Phone: +91 9876543210</p>
            <p className="mb-2">Email: info@rupeeloan.com</p>
          </address>
        </div>
      </div>
      
      <div className="container mx-auto px-4 pt-8 mt-8 border-t border-blue-800 text-center">
        <p>&copy; {new Date().getFullYear()} RupeeLoan. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;