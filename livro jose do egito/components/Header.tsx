
import React from 'react';

interface HeaderProps {
    onToggleTOC: () => void;
}

const Header: React.FC<HeaderProps> = ({ onToggleTOC }) => {
  return (
    <header className="bg-[#3a2e1e] text-white shadow-md w-full z-20 flex-shrink-0">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-lg md:text-xl font-semibold tracking-tight truncate mr-4" style={{ fontFamily: 'serif' }}>
          A Sabedoria de José do Egito
        </h1>
        <button 
            onClick={onToggleTOC}
            className="flex items-center space-x-2 px-3 py-1.5 bg-yellow-600/20 hover:bg-yellow-600/40 rounded-lg transition-colors border border-yellow-600/50"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h7" />
            </svg>
            <span className="text-sm font-medium text-yellow-100">Capítulos</span>
        </button>
      </div>
    </header>
  );
};

export default Header;
