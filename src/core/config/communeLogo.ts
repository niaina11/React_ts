// Ce dictionnaire associe le nom de la commune (en base de données) 
// au nom exact du fichier image (avec son extension)
export const COMMUNE_LOGOS: Record<string, string> = {
    "Fianarantsoa I": "fia.jpg",
    "fianarantsoa i": "fia.jpg",
    "Ambalavao": "armoiri.png",
    "Ambohimahasoa" : "soa.jpg",
    "Antsirabe": "logo_antsirabe.png",
    "Manakara": "manakara_v3.jpg",
    // Valeur par défaut si la commune n'est pas trouvée
    "default": "armoiri.png"
};