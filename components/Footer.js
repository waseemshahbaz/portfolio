import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4 text-center">
        <p>&copy; {new Date().getFullYear()} Waseem Shahbaz. All rights reserved.</p>
        <p className="mt-2">Crafted with React and ❤️</p>
        <div className="mt-4">
          <a href="#about" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 mx-2">About</a>
          <a href="#experience" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 mx-2">Experience</a>
          <a href="#projects" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 mx-2">Projects</a>
          <a href="#certifications" className="text-blue-400 hover:text-blue-300 transition-colors duration-300 mx-2">Certifications</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

