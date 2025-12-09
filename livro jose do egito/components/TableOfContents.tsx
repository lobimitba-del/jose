
import React from 'react';
import { StorySection } from '../types';

interface TOCProps {
  isOpen: boolean;
  onClose: () => void;
  sections: StorySection[];
  onSelectPage: (index: number) => void;
  currentPage: number;
}

const TableOfContents: React.FC<TOCProps> = ({ isOpen, onClose, sections, onSelectPage, currentPage }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div 
        className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#fdfbf7] h-full shadow-2xl flex flex-col transform transition-transform duration-300 ease-in-out">
        <div className="p-4 border-b border-[#3a2e1e]/10 flex justify-between items-center bg-[#3a2e1e] text-[#f0e6d2]">
          <h2 className="text-xl font-bold" style={{ fontFamily: 'serif' }}>Índice do Livro</h2>
          <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-grow overflow-y-auto p-4 space-y-2">
          {sections.map((section, index) => (
            <button
              key={section.id}
              onClick={() => onSelectPage(index)}
              className={`w-full text-left p-3 rounded-lg border transition-all flex items-start group
                ${currentPage === index 
                  ? 'bg-yellow-100 border-yellow-600 shadow-md' 
                  : 'bg-white border-transparent hover:border-yellow-300 hover:bg-yellow-50'
                }
              `}
            >
              <span className={`
                flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full text-sm font-bold mr-3 mt-1
                ${section.status === 'done' ? 'bg-green-100 text-green-800' : 'bg-gray-200 text-gray-600'}
                ${currentPage === index ? 'bg-yellow-600 text-white' : ''}
              `}>
                {index === 0 ? 'C' : index}
              </span>
              <div>
                <h3 className={`font-semibold ${currentPage === index ? 'text-yellow-900' : 'text-gray-800'}`}>
                  {section.title}
                </h3>
                <p className="text-xs text-gray-500 mt-1">{section.reference}</p>
                {section.status === 'done' && <span className="text-[10px] text-green-600 font-medium">Lido/Carregado</span>}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TableOfContents;
