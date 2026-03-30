// src/components/PercentageCircle.tsx
import React from 'react';

interface PercentageCircleProps {
  percentage: number; // Le pourcentage à afficher (0-100)
  size?: number; // Taille du cercle en pixels (ex: 80 pour 80px)
  strokeWidth?: number; // Épaisseur de la ligne du cercle
  progressColor?: string; // Couleur de la progression (ex: "text-green-500")
  bgColor?: string; // Couleur du fond du cercle (ex: "text-gray-300")
  textColor?: string; // Couleur du texte du pourcentage (ex: "text-white")
}

const PercentageCircle: React.FC<PercentageCircleProps> = ({
  percentage,
  size = 80, // Taille par défaut
  strokeWidth = 8, // Épaisseur par défaut
  progressColor = 'text-blue-500', // Couleur par défaut de la progression
  bgColor = 'bg-gray-300', // Couleur par défaut de l'arrière-plan du cercle
  textColor = 'text-white', // Couleur par défaut du texte du pourcentage
}) => {
  const radius = (size - strokeWidth) / 2; // Rayon du cercle intérieur
  const circumference = 2 * Math.PI * radius; // Circonférence du cercle

  // Calcule la longueur de la partie remplie du cercle
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className={`relative flex items-center justify-center`} style={{ width: size, height: size }}>
      <svg className="w-full h-full" viewBox={`0 0 ${size} ${size}`}>
        {/* Cercle d'arrière-plan */}
        <circle
          className={`${bgColor} fill-none`} // Applique la couleur de fond via Tailwind
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        {/* Cercle de progression */}
        <circle
          className={`${progressColor} fill-none transition-all duration-700 ease-out`} // Applique la couleur de progression via Tailwind
          strokeWidth={strokeWidth}
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round" // Donne des extrémités arrondies au trait
          transform={`rotate(-90 ${size / 2} ${size / 2})`} // Commence la progression en haut
        />
      </svg>
      {/* Texte du pourcentage au centre */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
        <span className={`${textColor} text-4xl font-bold`}>{percentage}%</span>
      </div>
    </div>
  );
};

export default PercentageCircle;