
import React, { useState, useEffect, useCallback } from 'react';

import { StorySection } from './types';
import { generateStorySection, generateImageForSection } from './services/geminiService';
import { INITIAL_SECTIONS } from './constants';
import Header from './components/Header';
import BookPage from './components/StoryCard';
import LoadingSpinner from './components/LoadingSpinner';
import Navigation from './components/Footer';
import TableOfContents from './components/TableOfContents';

const App: React.FC = () => {
  const [sections, setSections] = useState<StorySection[]>(INITIAL_SECTIONS);
  const [currentPage, setCurrentPage] = useState(0);
  const [isTOCOpen, setIsTOCOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Função para carregar uma página específica sob demanda
  const loadPageContent = useCallback(async (pageIndex: number) => {
    const section = sections[pageIndex];

    // Se já estiver carregado ou carregando, não faz nada
    if (section.status === 'done' || section.status === 'loading') {
        return;
    }

    // Atualiza status para loading localmente
    setSections(prev => prev.map((s, i) => i === pageIndex ? { ...s, status: 'loading' } : s));
    setError(null);

    try {
        // Chamadas paralelas para texto e imagem para agilizar
        const [textContent, imageContent, appContent] = await Promise.allSettled([
            generateStorySection(section.textPrompt),
            generateImageForSection(section.imagePrompt),
            section.applicationPrompt ? generateStorySection(section.applicationPrompt) : Promise.resolve(null)
        ]);

        const newContent = textContent.status === 'fulfilled' ? textContent.value : "Erro ao gerar texto.";
        const newImage = imageContent.status === 'fulfilled' ? imageContent.value : null;
        const newAppContent = appContent.status === 'fulfilled' ? appContent.value : null;

        // Se falhou tudo
        if (textContent.status === 'rejected' && textContent.reason?.message === "API_QUOTA_EXCEEDED") {
            throw new Error("API_QUOTA_EXCEEDED");
        }

        setSections(prev => prev.map((s, i) => i === pageIndex ? { 
            ...s, 
            status: 'done', 
            content: newContent,
            imageUrl: newImage,
            applicationContent: newAppContent
        } : s));

    } catch (err: any) {
        console.error(`Erro ao carregar página ${pageIndex}:`, err);
        setSections(prev => prev.map((s, i) => i === pageIndex ? { ...s, status: 'error' } : s));
        if (err.message === "API_QUOTA_EXCEEDED") {
             setError("Limite da API excedido. Aguarde um momento.");
        }
    }
  }, [sections]);

  // Carrega a página atual sempre que mudar
  useEffect(() => {
    loadPageContent(currentPage);
    // Pré-carrega a próxima página (opcional, para performance)
    if (currentPage < sections.length - 1) {
        const nextSection = sections[currentPage + 1];
        if (nextSection.status === 'pending') {
            // Pequeno delay para priorizar a página atual
            const timer = setTimeout(() => loadPageContent(currentPage + 1), 3000);
            return () => clearTimeout(timer);
        }
    }
  }, [currentPage, loadPageContent, sections]);

  const handleNext = () => {
    if (currentPage < sections.length - 1) {
      setCurrentPage(currentPage + 1);
      window.scrollTo(0, 0);
    }
  };

  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage(currentPage - 1);
      window.scrollTo(0, 0);
    }
  };
  
  const handleStart = () => {
      setCurrentPage(1);
      window.scrollTo(0, 0);
  }

  const handleJumpToPage = (index: number) => {
      setCurrentPage(index);
      setIsTOCOpen(false);
      window.scrollTo(0, 0);
  }

  return (
    <div className="min-h-screen bg-[#f0e6d2] text-[#3a2e1e] flex flex-col relative overflow-hidden">
      <Header onToggleTOC={() => setIsTOCOpen(!isTOCOpen)} />
      
      {/* Table of Contents Modal/Drawer */}
      <TableOfContents 
        isOpen={isTOCOpen} 
        onClose={() => setIsTOCOpen(false)} 
        sections={sections} 
        onSelectPage={handleJumpToPage}
        currentPage={currentPage}
      />

      <main className="flex-grow container mx-auto p-4 md:p-8 flex items-center justify-center z-10">
        <div className="w-full flex flex-col items-center">
            {error && (
                <div className="w-full max-w-2xl bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4" role="alert">
                    <strong className="font-bold">Atenção: </strong>
                    <span className="block sm:inline">{error}</span>
                </div>
            )}
            <BookPage section={sections[currentPage]} onStart={handleStart} />
        </div>
      </main>

      <Navigation 
          currentPage={currentPage}
          totalPages={sections.length}
          onNext={handleNext}
          onPrev={handlePrev}
          onOpenTOC={() => setIsTOCOpen(true)}
      />
    </div>
  );
};

export default App;
