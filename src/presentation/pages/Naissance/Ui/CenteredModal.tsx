import React from 'react';
import { cn } from '../../../../shared/utils';

interface CenteredModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
}

const CenteredModal: React.FC<CenteredModalProps> = ({ isOpen, onClose, title, children }) => {
  return (
    <>
      {/* Overlay (fond sombre) */}
      <div
        className={cn(
          'fixed inset-0 z-[99] bg-slate-900/40 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        )}
        onClick={onClose}
      />

      {/* Conteneur principal positionné à DROITE */}
      <div
        className={cn(
          'fixed inset-0 z-[100] flex justify-end transition-all duration-300 ease-in-out',
          isOpen ? 'visible' : 'invisible'
        )}
      >
        {/* Contenu du modal avec animation de Slide de la droite vers la gauche */}
        <div
          className={cn(
            'relative w-full max-w-lg bg-white shadow-2xl transition-all duration-500 ease-out flex flex-col h-screen',
            isOpen
              ? 'translate-x-0'
              : 'translate-x-full' // Sort complètement de l'écran par la droite
          )}
        >
          {/* En-tête Pro (Bleu Ardoise) */}
          <div className="flex items-center justify-between border-b border-slate-100 p-6 bg-white">
            <div>
              <h2 className="text-sm font-black text-slate-400 uppercase tracking-widest leading-none">Formulaire</h2>
              <p className="text-xl font-bold text-slate-800 mt-1">{title}</p>
            </div>
            <button
              onClick={onClose}
              className="size-10 flex items-center justify-center rounded-full bg-slate-50 text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all border-none cursor-pointer"
              aria-label="Fermer"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Corps du modal (prend toute la hauteur restante) */}
          <div className="flex-1 overflow-y-auto p-8 scrollbar-thin">
            {children}
          </div>

          {/* Optionnel : Pied de page pour des actions rapides */}
          <div className="p-4 border-t border-slate-50 bg-slate-50/50 flex justify-end">
             <button 
                onClick={onClose}
                className="px-6 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 border-none bg-transparent cursor-pointer uppercase"
             >
                Annuler
             </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default CenteredModal;