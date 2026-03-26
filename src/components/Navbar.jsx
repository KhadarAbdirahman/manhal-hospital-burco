import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  // 1. State-ka lagu maamulayo menu-ga moobiilka
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md p-4 sticky top-0 z-50">
      <div className="flex justify-between items-center max-w-7xl mx-auto">
        
     
        <div className="font-bold text-xl text-red-600 leading-tight">
          Manhal Hospital <br/>
          <span className="text-sm text-blue-900 font-normal italic text-secondary">Burco Specialist</span>
        </div>

       
        <div className="hidden md:flex gap-6 items-center font-medium">
          <Link to="/" className="hover:text-red-600">Home</Link>
          <Link to="/about" className="hover:text-red-600">About</Link>
          <Link to="/services" className="hover:text-red-600">Services</Link>
          <Link to="/doctors" className="hover:text-red-600">Doctors</Link>
          <Link to="/contact" className="hover:text-red-600">Contact</Link>
          
      
          <div className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold ml-4">
             Emergency: 716446
          </div>
        </div>

        <div className="md:hidden flex items-center">
          <button 
            onClick={() => setIsOpen(!isOpen)} 
            className="text-3xl text-blue-900 focus:outline-none"
          >
            {isOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden flex flex-col gap-4 mt-4 bg-gray-50 p-6 rounded-xl border-t">
          <Link to="/" onClick={() => setIsOpen(false)} className="text-lg border-b pb-2">Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)} className="text-lg border-b pb-2">About Us</Link>
          <Link to="/services" onClick={() => setIsOpen(false)} className="text-lg border-b pb-2">Services</Link>
          <Link to="/doctors" onClick={() => setIsOpen(false)} className="text-lg border-b pb-2">Doctors</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)} className="text-lg border-b pb-2">Contact</Link>
          
          <div className="bg-red-600 text-white p-4 rounded-lg font-bold text-center mt-2">
             Emergency: 716446
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;