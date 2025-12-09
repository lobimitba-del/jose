
import React, { useMemo } from 'react';
import { StorySection } from '../types';
import LoadingSpinner from './LoadingSpinner';

interface BookPageProps {
  section: StorySection;
  onStart?: () => void;
}

const RichTextRenderer: React.FC<{ text: string | null; isApplication?: boolean }> = ({ text, isApplication = false }) => {
    if (!text) return null;

    // 1. Limpeza inicial do Markdown e substituição de padrões
    const cleanText = text
        .replace(/\*\*(.*?)\*\*/g, '<b>$1</b>') // Substitui **bold** por <b>bold</b>
        .replace(/##/g, '') // Remove ## de headers
        .replace(/###/g, '') // Remove ### de headers
        .replace(/^\* /gm, '🔹 '); // Substitui * no início de linha por Emoji

    // 2. Divide em parágrafos
    const paragraphs = cleanText.split('\n').filter(p => p.trim() !== '');

    return (
        <div className="space-y-6">
            {paragraphs.map((p, index) => {
                // Renderização de HTML seguro para negrito
                const htmlContent = { __html: p };
                const isShortHeader = p.length < 60 && !p.includes('.') && (p === p.toUpperCase() || /^[A-Z0-9\s\p{Emoji}]+$/u.test(p));
                const isList = p.trim().startsWith('🔹') || p.trim().startsWith('•') || /^\p{Emoji}/u.test(p.trim());

                // Lógica para variar o estilo a cada X parágrafos para reduzir cansaço visual
                // Padrão: Normal
                // A cada 3: Destaque sutil (itálico/serifa diferente)
                // A cada 7: Box de destaque (fundo diferente)
                
                if (isApplication) {
                    // Estilo simplificado para a caixa de aplicação
                    if (isShortHeader) return <h4 key={index} className="text-yellow-800 font-bold mt-4 mb-2 uppercase tracking-wider text-sm" dangerouslySetInnerHTML={htmlContent} />;
                    return <p key={index} className="mb-3 text-[#4a3b22] leading-relaxed" dangerouslySetInnerHTML={htmlContent} />;
                }

                // Header detectado (Curto e sem ponto final)
                if (isShortHeader) {
                    return (
                        <h3 key={index} className="text-2xl font-serif font-bold text-[#855a15] mt-8 mb-4 border-b border-[#e6decb] pb-2" dangerouslySetInnerHTML={htmlContent} />
                    );
                }

                // Item de Lista
                if (isList) {
                    return (
                        <div key={index} className="pl-4 md:pl-8 py-1">
                            <p className="font-serif text-[#3a2e1e] text-lg leading-relaxed" dangerouslySetInnerHTML={htmlContent} />
                        </div>
                    );
                }

                // Variação Visual: "Box de Destaque" (A cada 7 parágrafos)
                if (index > 0 && index % 7 === 0) {
                    return (
                        <div key={index} className="my-8 p-6 bg-[#f5f0e6] border-l-4 border-[#cbaa68] rounded-r-lg shadow-sm">
                            <p className="font-serif text-[#5c4d35] text-lg leading-loose italic" dangerouslySetInnerHTML={htmlContent} />
                        </div>
                    );
                }

                // Variação Visual: "Texto de Ênfase" (A cada 3 parágrafos, se não for o box)
                if (index > 0 && index % 3 === 0) {
                    return (
                         <p key={index} className="text-lg md:text-xl font-serif text-[#2b2216] leading-loose opacity-90 pl-4 border-l-2 border-yellow-600/30" dangerouslySetInnerHTML={htmlContent} />
                    );
                }

                // Parágrafo Padrão
                return (
                    <p key={index} className="text-lg font-serif text-[#2b2216] leading-relaxed text-justify md:text-left" dangerouslySetInnerHTML={htmlContent} />
                );
            })}
        </div>
    );
};

const BookPage: React.FC<BookPageProps> = ({ section, onStart }) => {

  // Layout da Capa (ID 0) - Mantido igual, apenas ajuste fino
  if (section.id === 0) {
    return (
      <div className="w-full h-[85vh] max-w-lg bg-[#2a2015] rounded-2xl shadow-2xl overflow-hidden flex items-center justify-center relative text-white text-center p-6 border-4 border-[#cbaa68]">
        {section.status === 'loading' && <LoadingSpinner />}
        
        {section.imageUrl && section.status !== 'loading' && (
            <img 
              src={section.imageUrl} 
              alt={section.title} 
              className="w-full h-full object-cover absolute inset-0 z-0 opacity-60"
            />
        )}
        
        {!section.imageUrl && section.status !== 'loading' && (
           <div className="absolute inset-0 bg-gradient-to-br from-yellow-900 to-black z-0"></div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10"></div>
        
        <div className="relative z-20 flex flex-col items-center justify-between h-full py-10">
            <div className="space-y-4 animate-fade-in-up">
                <span className="inline-block px-3 py-1 bg-yellow-600/30 border border-yellow-500/50 rounded-full text-xs tracking-[0.2em] text-yellow-200 uppercase">
                    Edição Definitiva
                </span>
                <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-b from-yellow-100 to-[#cbaa68] drop-shadow-lg" style={{ fontFamily: 'serif' }}>
                    A Sabedoria de José
                </h1>
                <p className="text-lg md:text-2xl text-yellow-100/90 max-w-xs mx-auto italic font-serif mt-2">
                    50 Lições de Prosperidade e Fé
                </p>
            </div>

            <div className="space-y-6 w-full max-w-xs">
                 <p className="text-sm text-gray-300">Toque abaixo para iniciar a leitura.</p>
                {onStart && (
                    <button 
                        onClick={onStart} 
                        className="w-full py-4 bg-gradient-to-r from-[#cbaa68] to-[#855a15] hover:from-[#dcc085] hover:to-[#a37225] rounded-xl text-white font-bold text-xl shadow-xl shadow-yellow-900/50 transition-all transform hover:scale-[1.02] border border-yellow-200/30 tracking-wide"
                    >
                        {section.status === 'loading' ? 'Preparando...' : 'INICIAR LEITURA'}
                    </button>
                )}
            </div>
        </div>
      </div>
    )
  }

  // Estado de Carregamento
  if (section.status === 'loading' || section.status === 'pending') {
      return (
        <div className="w-full max-w-4xl min-h-[70vh] bg-[#fdfbf7] border border-[#e0d5c1] rounded-2xl shadow-xl p-8 flex flex-col items-center justify-center text-center space-y-8">
            <LoadingSpinner />
            <div className="animate-pulse">
                <h3 className="text-3xl font-serif text-[#3a2e1e] mb-3">Escrevendo Capítulo {section.chapterNumber}...</h3>
                <p className="text-xl text-[#8c7b66] font-medium">{section.title}</p>
                <div className="w-16 h-1 bg-yellow-600/30 mx-auto mt-6 rounded-full"></div>
                <p className="text-sm text-[#8c7b66]/70 mt-4 italic max-w-md mx-auto">
                    "Os pensamentos do diligente tendem somente para a abundância..." (Provérbios 21:5)
                </p>
            </div>
        </div>
      );
  }

  // Layout das Páginas de Conteúdo
  return (
    <div className="w-full max-w-4xl bg-[#fdfbf7] rounded-xl shadow-2xl overflow-hidden animate-fade-in border border-[#e6decb] mb-12">
        {/* Cabeçalho do Capítulo */}
        <div className="bg-[#e6decb]/20 p-6 md:p-8 border-b border-[#e6decb] flex flex-col items-center text-center">
             <span className="text-xs font-bold tracking-[0.2em] text-[#8c7b66] uppercase mb-2">Capítulo {section.chapterNumber}</span>
             <h2 className="text-3xl md:text-5xl font-bold text-[#3a2e1e] font-serif leading-tight">{section.title}</h2>
             <div className="flex items-center space-x-2 mt-4">
                 <span className="h-px w-8 bg-[#cbaa68]"></span>
                 <span className="text-base font-serif italic text-[#855a15] font-medium">{section.reference}</span>
                 <span className="h-px w-8 bg-[#cbaa68]"></span>
             </div>
        </div>

        {/* Imagem Principal */}
        <div className="w-full bg-[#f0e6d2] relative h-[300px] md:h-[400px] shadow-inner">
            {section.imageUrl ? (
                <div className="relative w-full h-full group">
                    <img 
                    src={section.imageUrl} 
                    alt={section.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                    />
                    <div className="absolute inset-0 shadow-[inset_0_0_40px_rgba(58,46,30,0.3)] pointer-events-none"></div>
                </div>
            ) : (
                <div className="flex flex-col items-center justify-center h-full p-6 text-[#8c7b66] text-center bg-pattern-sand">
                    <span className="text-5xl opacity-30 mb-4">📜</span>
                    <p className="text-sm italic opacity-70">Imagem em restauração...</p>
                </div>
            )}
        </div>

        {/* Corpo do Texto */}
        <div className="p-6 md:p-12">
            <div className="max-w-3xl mx-auto">
                {/* Renderizador de Texto Rico */}
                <RichTextRenderer text={section.content} />

                {/* Seção de Aplicação Prática */}
                {section.applicationContent && (
                    <div className="mt-12 relative">
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-[#fdfbf7] px-4 text-[#cbaa68]">
                             <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                             </svg>
                        </div>
                        <div className="bg-[#fffcf5] border-2 border-[#e6decb] border-dashed rounded-xl p-6 md:p-8 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-16 h-16 bg-yellow-100 rounded-bl-full -mr-8 -mt-8 opacity-50"></div>
                            
                            <h4 className="text-xl font-bold text-[#855a15] mb-6 flex items-center justify-center uppercase tracking-wide font-serif border-b border-yellow-100 pb-4">
                                Aplicação Prática
                            </h4>
                            
                            <RichTextRenderer text={section.applicationContent} isApplication={true} />
                        </div>
                    </div>
                )}
            </div>
            
            <div className="mt-12 text-center">
                 <span className="text-2xl text-[#cbaa68] opacity-50">~ ❦ ~</span>
            </div>
        </div>
    </div>
  );
};

export default BookPage;
