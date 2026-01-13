
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 border-t border-slate-700/50">
      <div className="container mx-auto px-6 py-6 text-center text-slate-400">
        <p>&copy; {new Date().getFullYear()} port80.ge. All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
