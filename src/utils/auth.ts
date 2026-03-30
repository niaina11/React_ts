import { jwtDecode, JwtPayload } from 'jwt-decode';

/**
 * Décode le token JWT et retourne les informations de l'utilisateur.
 * @param token Le token JWT à décoder.
 * @returns {object|null} L'objet contenant le nom et la commune, ou null si invalide.
 */
type CustomJwtPayload = JwtPayload & { commune?: string };

export const decodeUserFromToken = (token: string): object | null => {
    if (!token) {
        return null;
    }
    try {
        const decoded = jwtDecode<CustomJwtPayload>(token);
        
        // 🛑 Le nom d'utilisateur est généralement stocké dans le champ 'sub' (subject)
        const username = decoded.sub; 
        
        // 🛑 La commune est stockée dans le claim personnalisé 'commune'
        const commune = decoded.commune;

        return { username, commune };
    } catch (error) {
        console.error("Erreur de décodage du token :", error);
        return null;
    }
};