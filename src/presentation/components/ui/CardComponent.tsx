// src/components/CardComponents.tsx (ou le chemin où se trouve votre composant)

import React from "react";

interface CardComponentsProps {
  title: string;          // Ex: "Voitures à vendre"
  value: string;          // Ex: "2.03M" ou "20"
  percentage: number;     // Le pourcentage pour le cercle
  icon: React.ElementType; // Type pour les icônes de Lucide
  valueColor: string;     // Couleur Tailwind pour la valeur (ex: "text-orange-500")
  shadowColor: string;    // Couleur Tailwind pour l'ombre (ex: "shadow-orange-500")
}

export const CardComponents: React.FC<CardComponentsProps> = ({
  title,
  value,
  icon: Icon, // Renommage de la prop 'icon' en 'Icon' pour l'utiliser comme composant
  valueColor,
  shadowColor,
}) => {
  return (
    <div className={`rounded-2xl p-6 shadow-xl bg-[#97c0c7] mx-4 ${shadowColor}`}>
      <div className="flex items-center justify-between mb-4 px-4">
        <div className={`p-3 rounded-full ${valueColor} bg-opacity-20`}>
          <Icon size={28} className={valueColor} />
        </div>
        <div className="text-gray-700 text-sm font-medium">
          {title}
        </div>
      </div>

      <div className="flex items-center justify-center px-4"> 
        <h3 className={`text-3xl font-bold ${valueColor}`}>
          {value}
        </h3>
      </div>
    </div>
  );
};