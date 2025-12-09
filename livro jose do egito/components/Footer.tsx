
import React from 'react';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onOpenTOC: () => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, totalPages, onPrev, onNext, onOpenTOC }) => {
  if (currentPage === 0) return null; // Não mostra navegação na capa

  return (
    <footer className="bg-[#3a2e1e]/90 backdrop-blur-md text-white sticky bottom-0 w-full shadow-lg z-20 flex-shrink-0 border-t border-yellow-600/30">
      <div className="container mx-auto flex justify-between items-center px-4 py-3 md:py-4">
        <button
          onClick={onPrev}
          disabled={currentPage <= 1}
          className="flex items-center px-3 md:px-5 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm md:text-base font-medium"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          <span className="hidden md:inline">Anterior</span>
        </button>

        <div 
            onClick={onOpenTOC}
            className="flex flex-col items-center cursor-pointer hover:text-yellow-300 transition-colors"
        >
            <span className="text-xs text-yellow-400 uppercase tracking-widest">Capítulo</span>
            <span className="text-lg md:text-xl font-bold" style={{ fontFamily: 'serif' }}>
             {currentPage} <span className="text-gray-400 text-sm font-normal mx-1">/</span> {totalPages - 1}
            </span>
        </div>

        <button
          onClick={onNext}
          disabled={currentPage >= totalPages - 1}
          className="flex items-center px-3 md:px-5 py-2 bg-yellow-600 hover:bg-yellow-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all text-sm md:text-base font-medium"
        >
          <span className="hidden md:inline">Próximo</span>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 md:ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </footer>
  );
};

export default Navigation;
