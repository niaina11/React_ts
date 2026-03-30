// Interface pour les données de base d'une ligne ou d'une section
interface ActeDataItem {
  classe: string;
  valeur: string;
}

// Interface pour les données complètes de l'acte reçues de l'API Spring
export interface ActeNaissanceData {
  // Supposons que ces données sont formattées par le backend pour l'affichage
  marge: ActeDataItem[];
  contents: ActeDataItem[];
  mentions: string[]; // Les mentions marginales sont souvent une liste de chaînes
  footers: ActeDataItem[];
  // Vous pourriez vouloir ajouter d'autres champs de l'acte ici si nécessaire
}