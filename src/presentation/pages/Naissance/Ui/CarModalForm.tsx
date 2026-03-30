// src/components/SideModal.tsx

import React, { useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTimes } from '@fortawesome/free-solid-svg-icons';

interface SideModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    children: React.ReactNode;
}

const SideModal: React.FC<SideModalProps> = ({ isOpen, onClose, title, children }) => {
    const modalRef = useRef<HTMLDivElement>(null);

    // Effet pour gérer la fermeture de la modale au clic en dehors
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = 'hidden'; // Empêche le défilement du corps de la page
        } else {
            document.body.style.overflow = 'unset'; // Réactive le défilement du corps
        }

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.body.style.overflow = 'unset'; // S'assure que le défilement est réactivé lors du démontage
        };
    }, [isOpen, onClose]);

    // Ne rien rendre si la modale n'est pas ouverte pour optimisation
    if (!isOpen) {
        return null;
    }

    // Classes Tailwind CSS pour l'animation de glissement du contenu de la modale
    const modalContentClasses = `
        fixed top-0 right-0 h-full w-full md:w-1/2 lg:w-1/3 bg-white shadow-lg z-50 transform
        transition-transform duration-500 ease-in-out
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
    `;

    // Classes Tailwind CSS pour l'overlay (fond sombre)
    const overlayClasses = `
        fixed inset-0 bg-black z-40
        transition-opacity duration-500 ease-in-out
        ${isOpen ? 'opacity-50 pointer-events-auto' : 'opacity-0 pointer-events-none'}
    `;

    return (
        <>
            {/* Overlay sombre. Cliquer sur l'overlay ferme la modale. */}
            <div className={overlayClasses} onClick={onClose}></div>

            {/* Contenu de la modale */}
            <div ref={modalRef} className={modalContentClasses}>
                <div className="flex justify-around items-center p-4 bg-gray-200">
                    <h2 className="text-xl font-semibold text-gray-800">{title}</h2>
                </div>
                {/* Zone de contenu défilable */}
                <div className="p-4 overflow-y-auto" style={{ maxHeight: 'calc(100% - 70px)' }}> {/* Ajuster la hauteur si l'en-tête/pied de page change de taille */}
                    {children}
                </div>
            </div>
        </>
    );
};

export default SideModal;