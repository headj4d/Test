
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-sm border-b border-slate-700/50">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">
          <a href="#" className="hover:text-sky-400 transition-colors">port80<span className="text-sky-500">.ge</span></a>
        </h1>
        <a 
          href="#cta" 
          className="bg-sky-600 text-white font-semibold px-4 py-2 rounded-lg hover:bg-sky-500 transition-all duration-300 transform hover:scale-105"
        >
          Get Started
        </a>
      </div>
    </header>
  );
};

export default Header;
