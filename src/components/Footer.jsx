import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-blue-900 text-white pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
        
       
        <div>
          <h2 className="text-2xl font-bold mb-4">Manhal Hospital</h2>
          <p className="text-blue-100 leading-relaxed mb-6">
            Waxaan u taagannahay daryeelka caafimaadka bulshada tan iyo 2009. Khibrad, Tayo, iyo Naxariis.
          </p>
          <div className="flex gap-4">
          
            <a href="https://www.facebook.com/ManhalBurao/" target="_blank" rel="noreferrer" className="text-2xl hover:text-blue-400">
            
            </a>
         
            <a href="https://wa.me/252633330987" target="_blank" rel="noreferrer" className="text-2xl hover:text-green-400">
            
            </a>
          </div>
        </div>

    
        <div>
          <h3 className="text-xl font-bold mb-4 border-b border-blue-700 pb-2">Quick Links</h3>
          <ul className="space-y-3">
            <li><Link to="/" className="hover:text-blue-300">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-300">About Us</Link></li>
            <li><Link to="/services" className="hover:text-blue-300">Services</Link></li>
            <li><Link to="/doctors" className="hover:text-blue-300">Our Doctors</Link></li>
          </ul>
        </div>

    
        <div>
          <h3 className="text-xl font-bold mb-4 border-b border-blue-700 pb-2">Contact Info</h3>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-blue-100">
              <span>📧</span> 
              <span>manhalhospitalb@gmail.com</span>
            </li>
            <li className="flex items-start gap-3 text-blue-100">
              <span>📍</span>
              <span>Burco, Somaliland (Qasabka & HECO Area)</span>
            </li>
            <li className="flex items-start gap-3 text-blue-100 font-bold">
              <span>📞</span> 
              <span>Main: 716446 / Branch: 3330987</span>
            </li>
          </ul>
        </div>

      </div>

     
      <div className="mt-16 pt-8 border-t border-blue-800 text-center text-sm text-blue-300">
        © {new Date().getFullYear()} Manhal Hospital. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;