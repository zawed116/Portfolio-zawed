import React from 'react';

function Navbar() {
  return (
    <nav className="bg-white dark:bg-gray-900 shadow">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-16">
        <div className="flex-shrink-0 text-2xl font-bold text-blue-700 dark:text-white">
          MyPortfolio
        </div>
        <div className="flex space-x-4">
          <a href="#home" className="text-blue-700 hover:text-blue-400 px-3 py-2 rounded-md text-sm font-medium dark:text-white dark:hover:text-blue-400">Home</a>
          <a href="#about" className="text-gray-900 hover:text-blue-700 px-3 py-2 rounded-md text-sm font-medium dark:text-white dark:hover:text-blue-400">About</a>
          <a href="#skills" className="text-gray-900 hover:text-blue-700 px-3 py-2 rounded-md text-sm font-medium dark:text-white dark:hover:text-blue-400">Skills</a>
          <a href="#projects" className="text-gray-900 hover:text-blue-700 px-3 py-2 rounded-md text-sm font-medium dark:text-white dark:hover:text-blue-400">Projects</a>
          <a href="#contact" className="text-gray-900 hover:text-blue-700 px-3 py-2 rounded-md text-sm font-medium dark:text-white dark:hover:text-blue-400">Contact</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
