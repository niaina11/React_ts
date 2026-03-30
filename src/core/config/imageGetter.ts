/**
 * Génère l'URL complète d'une image stockée dans le dossier public ou build.
 * @param image Nom du fichier image (ex: "logo.png")
 */
function imgg(image: string): string {
    if (process.env.NODE_ENV === 'production') {
        // En production (Apache/Build)
        return `${process.env.REACT_APP_APACHE_URL!}/public/build/${image}`;
    } else {
        // En développement (Localhost)
        return `/${image}`;
    }
}

export default imgg;